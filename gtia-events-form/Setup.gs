/**
 * GTIA events: a Google Form, and a Sheet where one officer approves events.
 *
 * Paste this whole file, and appsscript.json, into a project at
 * script.google.com signed in as the club's Google account. Run `setup` once,
 * then `enableUploads`. README.md has the steps.
 *
 *   Form --> "Review" tab (private) --tick--> "Public" tab --> the website
 *
 * What is public is decided by formulas in the Sheet, so ticking and unticking
 * work without the script. The script copies submissions into Review, and
 * shares or removes uploaded photos to match the ticks.
 */

const TIME_ZONE = 'America/New_York';
const CATEGORIES = ['Annual event', 'Workshop', 'Internal'];
// The website has a file for each name: gtia-frontend/src/lib/eventsSheet.js.
const PHOTOS = ['Night Market', 'Culture Fest', 'Rooftop group'];
const NO_PHOTO = 'No photo';

const REVIEW_HEADERS = [
  'Approved', 'Event name', 'Type', 'Date', 'Last day', 'Location',
  'Description', 'Photo', 'Link', 'Submitted by (private)', 'Submitted',
];
const PUBLIC_HEADERS = ['title', 'category', 'start', 'end', 'location', 'description', 'photo', 'link'];
const ON_WEBSITE = 'On website';
// Must match oauthScopes in appsscript.json.
const SCOPES = [
  'forms', 'spreadsheets', 'script.scriptapp', 'script.external_request', 'drive.readonly', 'drive.file',
].map((name) => `https://www.googleapis.com/auth/${name}`);

// The last column of Review: says why a row is, or is not, on the website.
const STATUS_FORMULA = `=ARRAYFORMULA(
IF(ROW(A:A)=1,"Status",
IF((B:B="")*(D:D="")*(F:F="")*(G:G=""),"",
IF(LEN(TRIM(B:B))=0,"Add an event name",
IF((C:C<>"${CATEGORIES[0]}")*(C:C<>"${CATEGORIES[1]}")*(C:C<>"${CATEGORIES[2]}"),"Choose a type",
IF(ISNUMBER(D:D)=FALSE,"Pick a date",
IF((E:E<>"")*(ISNUMBER(E:E)=FALSE),"Pick the last day again",
IF((E:E<>"")*(E:E<D:D),"Last day is before the date",
IF(LEN(TRIM(F:F))=0,"Add a location",
IF(LEN(TRIM(G:G))=0,"Add a description",
IF(A:A=TRUE,"${ON_WEBSITE}","Waiting for approval")))))))))))`;

// One formula per public column, all with the same filter so the rows line up.
// Columns J and K (who submitted, and when) are deliberately not here.
function publicFormulas() {
  const column = (value) =>
    `=ARRAYFORMULA(IFNA(FILTER(${value},Review!L:L="${ON_WEBSITE}"),""))`;
  const day = (col) =>
    column(`IF(Review!${col}:${col}="","",TEXT(Review!${col}:${col},"yyyy-mm-dd"))`);
  const text = (col) => column(`Review!${col}:${col}`);
  return [text('B'), text('C'), day('D'), day('E'), text('F'), text('G'), text('H'), text('I')];
}

/** Run once. Creates the Form, the Sheet and the link between them. */
function setup() {
  requirePermissions();
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('FORM_ID')) {
    console.log('Already set up, so nothing was created.');
    showLinks();
    return;
  }

  const book = SpreadsheetApp.create('GTIA Events');
  // Fixed, so dates read the same whatever the club account's settings are.
  book.setSpreadsheetLocale('en_US');
  book.setSpreadsheetTimeZone(TIME_ZONE);

  const review = book.getSheets()[0].setName('Review');
  checkTextStaysText(review);
  buildReview(review);
  const imported = book.insertSheet('Imported');
  imported.getRange('A1').setValue('Submissions already copied to Review. Do not edit.');
  imported.hideSheet();
  const publicTab = book.insertSheet('Public');
  buildPublic(publicTab);

  appendToReview(review, STARTING_EVENTS.map((event) => Object.assign({ approved: true }, event)));
  checkPublicTab(publicTab);

  const { form, questions } = buildForm();
  ScriptApp.newTrigger('importResponses').forForm(form).onFormSubmit().create();
  props.setProperties({
    FORM_ID: form.getId(),
    SHEET_ID: book.getId(),
    QUESTIONS: JSON.stringify(questions),
  });

  book.setActiveSheet(review);
  console.log('Setup finished.');
  showLinks();
}

// Google lets people grant some permissions and skip others, and triggers can't
// ask for the rest later. This stops and asks for whatever is missing. It also
// fails, rather than carrying on, if appsscript.json wasn't saved.
function requirePermissions() {
  ScriptApp.requireScopes(ScriptApp.AuthMode.FULL, SCOPES);
}

/** Prints the three links again. */
function showLinks() {
  const props = PropertiesService.getScriptProperties();
  const form = FormApp.openById(props.getProperty('FORM_ID'));
  console.log(`Form to share with members: ${form.getPublishedUrl()}`);
  console.log(`Form settings (club account only): ${form.getEditUrl()}`);
  console.log(`Sheet for the officer: ${SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getUrl()}`);
}

/**
 * Copies new submissions into Review, unapproved. Runs on every submission and
 * picks up any it missed, so it is also safe to run by hand.
 */
function importResponses() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props = PropertiesService.getScriptProperties();
    const book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
    const questions = JSON.parse(props.getProperty('QUESTIONS'));
    const log = book.getSheetByName('Imported');
    // Kept apart from Review, so a row the officer deletes doesn't come back.
    const done = new Set(log.getRange(1, 1, log.getLastRow(), 1).getValues().map(([id]) => String(id)));

    const fresh = FormApp.openById(props.getProperty('FORM_ID'))
      .getResponses()
      .filter((response) => !done.has(asLogId(response.getId())));
    if (!fresh.length) return;

    const events = fresh.map((response) => {
      const event = { approved: false, submitted: response.getTimestamp() };
      response.getItemResponses().forEach((answer) => {
        // Found by id, so rewording a question doesn't break the import.
        const key = questions[String(answer.getItem().getId())];
        if (key) event[key] = answer.getResponse();
      });
      return event;
    });

    prepareUploads(events, props);
    const review = book.getSheetByName('Review');
    const first = appendToReview(review, events);
    log
      .getRange(log.getLastRow() + 1, 1, fresh.length, 1)
      .setValues(fresh.map((response) => [asLogId(response.getId())]));
    // After logging: if this failed first, catchUp would copy the events again every hour.
    writeUploads(review, first, events);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

// The prefix keeps Sheets from reading an id as a number or a formula.
function asLogId(id) {
  return `id:${id}`;
}

// SECURITY: anyone can submit the Form. Without the apostrophe, Sheets would
// run an answer such as =IMPORTXML(...) as a formula, which could send the
// private Review tab to someone else. Every piece of text must go through this.
function asText(value) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  return text ? `'${text}` : '';
}

// A day as Sheets' own day number, so no time zone can move it.
function asDay(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
  if (!match) return ''; // Status asks for a date.
  return (Date.UTC(match[1], match[2] - 1, match[3]) - Date.UTC(1899, 11, 30)) / 86400000;
}

// Type, dates and Photo have dropdown or date rules, and Sheets throws on a
// value that breaks one, which would jam every later import. So those are left
// blank unless valid, and Status tells the officer what to fill in.
function asChoice(value, options) {
  return options.indexOf(value) === -1 ? '' : asText(value);
}

function toRow(event) {
  const end = asDay(event.end);
  // An unreadable last day blanks the date too, so that the event waits for the
  // officer instead of going out as a one-day event.
  const start = event.end && end === '' ? '' : asDay(event.start);
  return [
    event.approved === true,
    asText(event.title),
    asChoice(event.category, CATEGORIES),
    start,
    end,
    asText(event.location),
    asText(event.description),
    asChoice(event.photo, PHOTOS),
    asText(event.link),
    asText(event.submitter),
    event.submitted ? asText(Utilities.formatDate(event.submitted, TIME_ZONE, 'MMM d, yyyy h:mm a')) : '',
  ];
}

function appendToReview(sheet, events) {
  // getLastRow() can't be used: checkboxes and Status fill the sheet to the bottom.
  const filled = sheet.getRange(1, 2, sheet.getMaxRows(), REVIEW_HEADERS.length - 1).getValues();
  let last = filled.length;
  while (last > 1 && filled[last - 1].every((cell) => cell === '')) last--;

  const missing = last + events.length - sheet.getMaxRows();
  if (missing > 0) sheet.insertRowsAfter(sheet.getMaxRows(), missing);

  formatReviewRows(sheet, last + 1, events.length);
  // Stops at K. Writing in L would break the Status formula.
  sheet.getRange(last + 1, 1, events.length, REVIEW_HEADERS.length).setValues(events.map(toRow));
  return last + 1;
}

function formatReviewRows(sheet, first, count) {
  const dropdown = (options) =>
    SpreadsheetApp.newDataValidation().requireValueInList(options, true).setAllowInvalid(false).build();
  const date = SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build();

  sheet.getRange(first, 1, count, 1).insertCheckboxes();
  sheet.getRange(first, 3, count, 1).setDataValidation(dropdown(CATEGORIES));
  sheet.getRange(first, 4, count, 2).setDataValidation(date).setNumberFormat('mmm d, yyyy');
  sheet.getRange(first, 8, count, 1).setDataValidation(dropdown(PHOTOS));
}

function buildReview(sheet) {
  sheet.getRange(1, 1, 1, REVIEW_HEADERS.length).setValues([REVIEW_HEADERS]);
  formatReviewRows(sheet, 2, sheet.getMaxRows() - 1);
  sheet.getRange('L1').setFormula(STATUS_FORMULA);
  sheet.setFrozenRows(1);
  sheet.getRange('A1:L1').setFontWeight('bold').setBackground('#CEEFFF');
  [80, 190, 120, 115, 115, 150, 330, 120, 180, 170, 160, 190].forEach((width, i) => {
    sheet.setColumnWidth(i + 1, width);
  });
  sheet.getRange('G:G').setWrap(true);
  sheet.getRange('A1:L1').protect().setDescription('Column headings').setWarningOnly(true);
  sheet.getRange('L:L').protect().setDescription('Status fills itself in').setWarningOnly(true);
}

function buildPublic(sheet) {
  sheet.getRange(1, 1, 1, PUBLIC_HEADERS.length).setValues([PUBLIC_HEADERS]).setFontWeight('bold');
  publicFormulas().forEach((formula, i) => sheet.getRange(2, i + 1).setFormula(formula));
  sheet.setFrozenRows(1);
  sheet.protect().setDescription('Fills itself in from Review').setWarningOnly(true);
}

function buildForm() {
  const form = FormApp.create('Submit a GTIA event', true)
    .setDescription(
      'An officer checks each event before it goes on the website. Everything except your name is public once approved, ' +
        'so leave out home addresses, door codes and private meeting links.'
    )
    .setCollectEmail(false)
    .setConfirmationMessage('Thanks! Your event will appear on the website after an officer approves it.');

  const shortText = (max) =>
    FormApp.createTextValidation()
      .requireTextLengthLessThanOrEqualTo(max)
      .setHelpText(`Keep it to ${max} characters.`)
      .build();

  const questions = {};
  const remember = (key, item) => {
    questions[String(item.getId())] = key;
  };

  remember('title', form.addTextItem().setTitle('Event name').setRequired(true).setValidation(shortText(50)));
  remember(
    'category',
    form
      .addMultipleChoiceItem()
      .setTitle('Type of event')
      .setHelpText('Internal events are for ambassadors, but they still show on the public website.')
      .setChoiceValues(CATEGORIES)
      .setRequired(true)
  );
  remember(
    'start',
    form.addDateItem().setTitle('Date').setHelpText('The day in Atlanta. For several days, pick the first.').setRequired(true)
  );
  remember('end', form.addDateItem().setTitle('Last day').setHelpText('Only for events over several days.'));
  remember('location', form.addTextItem().setTitle('Location').setRequired(true).setValidation(shortText(80)));
  remember(
    'description',
    form
      .addParagraphTextItem()
      .setTitle('Short description')
      .setHelpText('One or two sentences, up to 160 characters.')
      .setRequired(true)
      .setValidation(
        FormApp.createParagraphTextValidation()
          .requireTextLengthLessThanOrEqualTo(160)
          .setHelpText('Keep it to 160 characters.')
          .build()
      )
  );
  remember(
    'photo',
    form
      .addListItem()
      .setTitle('Photo')
      .setHelpText('Without a photo the card has a plain blue header.')
      .setChoiceValues([NO_PHOTO].concat(PHOTOS))
  );
  remember(
    'link',
    form
      .addTextItem()
      .setTitle('Sign-up or details link')
      .setHelpText('The whole address, starting with https://')
      .setValidation(FormApp.createTextValidation().requireTextIsUrl().build())
  );
  remember(
    'submitter',
    form
      .addTextItem()
      .setTitle('Your name')
      .setHelpText('Only officers see this.')
      .setRequired(true)
      .setValidation(shortText(80))
  );
  return { form, questions };
}

// The two checks below test, on Google itself, what the safety of this setup
// depends on. If either fails, setup stops before a Form exists.
function checkTextStaysText(sheet) {
  const cell = sheet.getRange('A1');
  cell.setValue(asText('=1+1'));
  SpreadsheetApp.flush();
  const safe = cell.getFormula() === '' && cell.getValue() === '=1+1';
  cell.clearContent();
  if (!safe) throw new Error('Stopped: Sheets ran submitted text as a formula. Do not share a Form.');
}

function checkPublicTab(sheet) {
  SpreadsheetApp.flush();
  const rows = sheet.getRange(2, 1, STARTING_EVENTS.length + 1, 3).getDisplayValues();
  const correct = STARTING_EVENTS.every(
    (event, i) => rows[i][0] === event.title && rows[i][2] === event.start
  );
  if (!correct || rows[STARTING_EVENTS.length][0] !== '') {
    throw new Error(`Stopped: the Public tab is wrong. It shows ${JSON.stringify(rows)}`);
  }
}

/* ---------------------------------------------------------------------------
 * Photo uploads. README.md has the steps; `enableUploads` switches them on.
 *
 *   upload (private) --approved--> small copy without metadata (public link)
 *
 * The original is never shared. The copy is deleted when the event is
 * unticked, deleted, incomplete, or "Use upload" is unticked.
 *
 * SECURITY: this script can read the club's whole Drive, and everyone who can
 * edit the Sheet can type in it. So the Sheet is never trusted for file ids:
 *   - only ids that arrived as Form uploads (UPLOAD_KEY) are ever published;
 *   - only copies this script recorded (COPY_KEY) are ever shared or deleted.
 * Both records live in script properties, which Sheet editors can't reach.
 * The appsscript.json scopes also stop it changing files it didn't create.
 * Don't use DriveApp here, as it needs full write access to the whole Drive.
 * ------------------------------------------------------------------------ */

const DRIVE_API = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
const UPLOAD_KEY = 'UPLOAD_';
const COPY_KEY = 'COPY_';
const COPY_SIZE = 1000; // long edge in pixels
const PREVIEW_SIZE = 220;

// Review columns that uploads add, after Status in L.
const UPLOAD_COLUMNS = { preview: 13, use: 14, id: 15, state: 16 };
const UPLOAD_ID_HEADER = 'Upload id (private)';

const PHOTO_STATE_FORMULA = `=ARRAYFORMULA(
IF(ROW(O:O)=1,"Photo status",
IF(O:O="","",
IF(N:N<>TRUE,"Not used",
IF(L:L<>"${ON_WEBSITE}","Private until approved",
IFNA(VLOOKUP(O:O,Photos!A:C,3,FALSE),"Getting ready"))))))`;

// An upload in use wins over the dropdown. It is looked up by id, not by row,
// so sorting Review can't put a photo on the wrong event.
const PUBLIC_PHOTO_FORMULA =
  '=ARRAYFORMULA(IFNA(FILTER(IF((Review!N:N=TRUE)*(Review!O:O<>""),' +
  `IFNA(VLOOKUP(Review!O:O,Photos!A:B,2,FALSE),""),Review!H:H),Review!L:L="${ON_WEBSITE}"),""))`;

/**
 * Run after `setup`, once the Form has its file upload question (which Google
 * only lets a person add). Safe to run again, for example if that question is
 * deleted and added back.
 */
function enableUploads() {
  requirePermissions();
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('FORM_ID')) throw new Error('Run setup first.');

  const form = FormApp.openById(props.getProperty('FORM_ID'));
  const found = form.getItems(FormApp.ItemType.FILE_UPLOAD);
  if (found.length !== 1) {
    throw new Error(
      `The Form needs exactly one "File upload" question and has ${found.length}. Nothing was changed.`
    );
  }
  checkPhotoHosting();

  const book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  // Only the first time: inserting checkboxes again would untick every photo.
  if (!props.getProperty('UPLOADS')) buildUploadColumns(book);

  const questions = JSON.parse(props.getProperty('QUESTIONS'));
  Object.keys(questions).forEach((id) => {
    if (questions[id] === 'upload') delete questions[id];
  });
  questions[String(found[0].getId())] = 'upload';
  props.setProperties({ QUESTIONS: JSON.stringify(questions), UPLOADS: 'on' });

  form.setDescription(
    'An officer checks each event and photo before they go on the website. Everything except your name is public once approved, ' +
      'so leave out home addresses, door codes and private meeting links, and only upload photos of people who are happy to be on the website. ' +
      'You need a Google account, because this Form accepts photos.'
  );

  ScriptApp.getProjectTriggers()
    .filter((trigger) => ['syncPhotos', 'catchUp'].indexOf(trigger.getHandlerFunction()) !== -1)
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  // onChange rather than onEdit, because it also sees deleted rows.
  ScriptApp.newTrigger('syncPhotos').forSpreadsheet(book).onChange().create();
  ScriptApp.newTrigger('catchUp').timeBased().everyHours(1).create();

  console.log('Photo uploads are on.');
}

/** Hourly: retries anything that failed. Safe to run by hand. */
function catchUp() {
  importResponses();
  syncPhotos();
}

function buildUploadColumns(book) {
  const photos = book.getSheetByName('Photos') || book.insertSheet('Photos');
  photos.getRange(1, 1, 1, 3).setValues([['Upload id', 'Public photo', 'State']]);
  photos.hideSheet();

  const review = book.getSheetByName('Review');
  const { preview, use, id, state } = UPLOAD_COLUMNS;
  review.getRange(1, preview, 1, 3).setValues([['Uploaded photo', 'Use upload', UPLOAD_ID_HEADER]]);
  review.getRange(2, use, review.getMaxRows() - 1, 1).insertCheckboxes();
  review.getRange(1, state).setFormula(PHOTO_STATE_FORMULA);
  review.getRange('M1:P1').setFontWeight('bold').setBackground('#CEEFFF');
  review.setColumnWidth(preview, 170);
  review.setColumnWidth(use, 100);
  review.setColumnWidth(state, 190);
  review.hideColumns(id);
  review.getRange('O:P').protect().setDescription('Photo columns fill themselves in').setWarningOnly(true);

  book.getSheetByName('Public').getRange(2, 7).setFormula(PUBLIC_PHOTO_FORMULA);
}

/** Called by importResponses, before the rows are written. */
function prepareUploads(events, props) {
  if (!props.getProperty('UPLOADS')) return;
  events.forEach((event) => {
    const id = [].concat(event.upload || [])[0];
    event.upload = '';
    if (!id || !isFileId(id)) return;
    props.setProperty(UPLOAD_KEY + id, '1');
    event.upload = id;
    try {
      event.preview = smallPicture(id, PREVIEW_SIZE);
    } catch (error) {
      console.log(`No preview for ${id}: ${error.message}`);
    }
  });
}

/** Called by importResponses, for the rows it just wrote starting at `first`. */
function writeUploads(sheet, first, events) {
  events.forEach((event, i) => {
    if (!event.upload) return;
    const row = first + i;
    sheet.getRange(row, UPLOAD_COLUMNS.id).setValue(asText(event.upload));
    sheet.getRange(row, UPLOAD_COLUMNS.use).insertCheckboxes().setValue(true);
    const cell = sheet.getRange(row, UPLOAD_COLUMNS.preview);
    try {
      // Built into the cell, so the officer sees it without any file being shared.
      const { bytes, mime } = event.preview;
      const image = SpreadsheetApp.newCellImage()
        .setSourceUrl(`data:${mime};base64,${Utilities.base64Encode(toSigned(bytes))}`)
        .build();
      cell.setValue(image);
      sheet.setRowHeight(row, 100);
    } catch (error) {
      cell.setValue('No preview: open it in the Form responses');
    }
  });
}

/** Makes what is shared match what is approved. Runs on every change to the Sheet. */
function syncPhotos() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props = PropertiesService.getScriptProperties();
    if (!props.getProperty('UPLOADS')) return;
    const book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
    SpreadsheetApp.flush();

    const review = book.getSheetByName('Review');
    const [header, ...rows] = review.getRange(1, 1, review.getMaxRows(), UPLOAD_COLUMNS.state).getValues();
    // A moved column or broken formula would read as "nothing is approved".
    if (header[11] !== 'Status' || header[UPLOAD_COLUMNS.id - 1] !== UPLOAD_ID_HEADER) {
      throw new Error('Review columns have moved or Status is broken, so photos were left as they are.');
    }

    const saved = props.getProperties();
    const wanted = new Set();
    const states = new Map();
    rows.forEach((row) => {
      const id = String(row[UPLOAD_COLUMNS.id - 1]);
      if (!id || row[0] !== true || row[11] !== ON_WEBSITE || row[UPLOAD_COLUMNS.use - 1] !== true) return;
      if (isFileId(id) && saved[UPLOAD_KEY + id]) wanted.add(id);
      else states.set(id, ['', 'Not a Form upload, so not shared']);
    });

    // Take down first, so that a failure while adding can't delay a removal.
    Object.keys(saved)
      .filter((key) => key.indexOf(COPY_KEY) === 0 && !wanted.has(key.slice(COPY_KEY.length)))
      .forEach((key) => {
        try {
          deleteCopy(JSON.parse(saved[key]).file);
          props.deleteProperty(key);
        } catch (error) {
          states.set(key.slice(COPY_KEY.length), ['', 'Could not remove yet, retrying hourly']);
          console.log(`Removing a photo failed: ${error.message}`);
        }
      });

    wanted.forEach((id) => {
      try {
        states.set(id, [`drive:${publishCopy(id, props, saved[COPY_KEY + id])}`, ON_WEBSITE]);
      } catch (error) {
        states.set(id, ['', 'Could not share yet, retrying hourly']);
        console.log(`Sharing a photo failed: ${error.message}`);
      }
    });

    writePhotoStates(book.getSheetByName('Photos'), states);
  } finally {
    lock.releaseLock();
  }
}

function writePhotoStates(sheet, states) {
  const before = sheet
    .getRange(1, 1, Math.max(sheet.getLastRow(), 1), 3)
    .getValues()
    .slice(1)
    .map((row) => row.map(String));
  const after = Array.from(states, ([id, [photo, state]]) => [id, photo, state]);
  if (JSON.stringify(before) === JSON.stringify(after)) return;

  // Written over the old rows in one go, so the Public tab never sees it empty.
  const rows = after.map(([id, photo, state]) => [asText(id), photo, state]);
  while (rows.length < before.length) rows.push(['', '', '']);
  const missing = rows.length + 1 - sheet.getMaxRows();
  if (missing > 0) sheet.insertRowsAfter(sheet.getMaxRows(), missing);
  if (rows.length) sheet.getRange(2, 1, rows.length, 3).setValues(rows);
}

/** Returns the id of the public copy, making or finishing it if needed. */
function publishCopy(id, props, savedCopy) {
  let copy = savedCopy ? JSON.parse(savedCopy) : null;
  if (copy && copy.shared) return copy.file;

  const key = COPY_KEY + id;
  if (!copy || !copy.filled) {
    const picture = smallPicture(id, COPY_SIZE);
    if (!copy) {
      const file = JSON.parse(
        drive(DRIVE_API, {
          method: 'post',
          contentType: 'application/json',
          // A fixed name: the upload's own name contains the member's name.
          payload: JSON.stringify({ name: 'GTIA event photo (public copy)', mimeType: picture.mime }),
        }).getContentText()
      );
      copy = { file: file.id };
      props.setProperty(key, JSON.stringify(copy)); // At once, so it can't be orphaned.
    }
    drive(`${DRIVE_UPLOAD}/${copy.file}?uploadType=media`, {
      method: 'patch',
      contentType: picture.mime,
      payload: toSigned(picture.bytes),
    });
    copy.filled = true;
    props.setProperty(key, JSON.stringify(copy));
  }

  shareWithAnyone(copy.file);
  copy.shared = true;
  props.setProperty(key, JSON.stringify(copy));
  return copy.file;
}

function shareWithAnyone(file) {
  drive(`${DRIVE_API}/${file}/permissions`, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ role: 'reader', type: 'anyone', allowFileDiscovery: false }),
  });
}

function deleteCopy(file) {
  // 404 means someone already deleted it.
  drive(`${DRIVE_API}/${file}`, { method: 'delete' }, [404]);
}

/** A downsized picture of an upload, with all metadata removed. */
function smallPicture(id, size) {
  const file = JSON.parse(drive(`${DRIVE_API}/${id}?fields=mimeType,thumbnailLink`).getContentText());
  if (String(file.mimeType).indexOf('image/') !== 0) throw new Error('The upload is not an image.');

  const link = String(file.thumbnailLink || '');
  // The request carries the Drive token, so it may only go to Google.
  if (!/^https:\/\/[a-z0-9.-]+\.googleusercontent\.com\//.test(link)) {
    throw new Error('Google has no thumbnail for this yet.');
  }
  const response = drive(link.replace(/=s\d+$/, `=s${size}`));
  return withoutMetadata(response.getBlob().getBytes());
}

function drive(url, options, allowed) {
  const response = UrlFetchApp.fetch(
    url,
    Object.assign({}, options, {
      headers: { Authorization: `Bearer ${ScriptApp.getOAuthToken()}` },
      muteHttpExceptions: true,
    })
  );
  const code = response.getResponseCode();
  if (code >= 300 && (allowed || []).indexOf(code) === -1) {
    throw new Error(`Google answered ${code}: ${response.getContentText().slice(0, 300)}`);
  }
  return response;
}

function isFileId(value) {
  return /^[A-Za-z0-9_-]{20,100}$/.test(String(value));
}

// SECURITY: photos from phones can carry the GPS position of someone's home.
// This keeps only what is needed to draw the picture and drops everything
// else. An unknown or damaged format throws, so it is never shared.
function withoutMetadata(signedBytes) {
  const bytes = Array.from(signedBytes, (byte) => byte & 0xff);
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return { mime: 'image/jpeg', bytes: cleanJpeg(bytes) };
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return { mime: 'image/png', bytes: cleanPng(bytes) };
  throw new Error('Not a JPEG or PNG.');
}

function cleanJpeg(bytes) {
  const parts = [[0xff, 0xd8]];
  let at = 2;
  while (at < bytes.length) {
    if (bytes[at] !== 0xff) throw new Error('Damaged JPEG.');
    while (bytes[at + 1] === 0xff) at++; // padding
    const marker = bytes[at + 1];
    if (marker === 0xd9) {
      parts.push([0xff, 0xd9]); // Anything after this, like a Live Photo's video, is dropped.
      return [].concat.apply([], parts);
    }

    const end = at + 2 + ((bytes[at + 2] << 8) | bytes[at + 3]);
    if (!(end >= at + 4 && end <= bytes.length)) throw new Error('Damaged JPEG.');
    const label = String.fromCharCode.apply(null, bytes.slice(at + 4, Math.min(at + 15, end)));
    const colourProfile = marker === 0xe2 && label === 'ICC_PROFILE';
    const adobeColour = marker === 0xee;
    const metadata = (marker >= 0xe0 && marker <= 0xef) || marker === 0xfe;
    if (!metadata || colourProfile || adobeColour) parts.push(bytes.slice(at, end));
    at = end;

    if (marker === 0xda) {
      // Picture data runs until a marker that isn't a stuffed byte or a restart.
      const start = at;
      while (at < bytes.length) {
        const next = bytes[at + 1];
        if (bytes[at] === 0xff && next !== 0 && next !== 0xff && !(next >= 0xd0 && next <= 0xd7)) break;
        at++;
      }
      parts.push(bytes.slice(start, at));
    }
  }
  throw new Error('Incomplete JPEG.');
}

function cleanPng(bytes) {
  const keep = ['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND', 'sRGB', 'gAMA'];
  const parts = [bytes.slice(0, 8)];
  let at = 8;
  while (at + 12 <= bytes.length) {
    const length = bytes[at] * 16777216 + (bytes[at + 1] << 16) + (bytes[at + 2] << 8) + bytes[at + 3];
    const end = at + 12 + length;
    if (end > bytes.length) throw new Error('Damaged PNG.');
    const type = String.fromCharCode.apply(null, bytes.slice(at + 4, at + 8));
    if (keep.indexOf(type) !== -1) parts.push(bytes.slice(at, end));
    if (type === 'IEND') return [].concat.apply([], parts);
    at = end;
  }
  throw new Error('Incomplete PNG.');
}

// Apps Script wants bytes from -128 to 127.
function toSigned(bytes) {
  return bytes.map((byte) => (byte > 127 ? byte - 256 : byte));
}

// Tries, on Google itself, everything publishing a photo needs, on a 1px square.
function checkPhotoHosting() {
  const square = Utilities.base64Decode(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='
  );
  const file = JSON.parse(
    drive(DRIVE_API, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ name: 'GTIA upload check', mimeType: 'image/png' }),
    }).getContentText()
  ).id;
  try {
    drive(`${DRIVE_UPLOAD}/${file}?uploadType=media`, { method: 'patch', contentType: 'image/png', payload: square });
    shareWithAnyone(file);
    for (let attempt = 0; attempt < 8; attempt++) {
      // No token: this is how a visitor's browser asks.
      const response = UrlFetchApp.fetch(`https://lh3.googleusercontent.com/d/${file}=w800`, {
        muteHttpExceptions: true,
      });
      const type = String(response.getBlob().getContentType());
      if (response.getResponseCode() === 200 && type.indexOf('image/') === 0) return;
      Utilities.sleep(2500);
    }
    throw new Error('Stopped: Google would not serve a shared image, so uploads were not switched on.');
  } finally {
    deleteCopy(file);
  }
}

// What the website showed when this was written. Edit them in the Sheet, not here.
const STARTING_EVENTS = [
  {
    title: 'Night Market',
    category: 'Annual event',
    start: '2026-11-08',
    location: 'Tech Green',
    description: 'Our biggest celebration of the year — food, performances, and culture from around the globe.',
    photo: 'Night Market',
  },
  {
    title: 'Lantern Walk',
    category: 'Annual event',
    start: '2027-01-14',
    location: 'Tech Green',
    description: 'A campus night walk lit by lanterns, music, and stories from home.',
  },
  {
    title: 'Welcome Picnic',
    category: 'Annual event',
    start: '2026-08-18',
    location: 'CRC Lawn',
    description: 'Meet your cohort, grab a plate, and find your people before classes start.',
  },
  {
    title: 'Culture Fest',
    category: 'Annual event',
    start: '2027-03-15',
    location: 'Various Locations',
    description: 'A week-long celebration of culture from around the globe.',
    photo: 'Culture Fest',
  },
  {
    title: 'Visa 101',
    category: 'Workshop',
    start: '2026-09-12',
    location: 'Clough 152',
    description: 'Immigration basics, CPT/OPT timelines, and a Q&A with OIE staff.',
  },
  {
    title: 'Résumé Workshop',
    category: 'Workshop',
    start: '2027-02-15',
    location: 'Clough 152',
    description: "Polish your résumé with recruiters and alumni who've landed internships.",
  },
  {
    title: 'Photo Walk',
    category: 'Workshop',
    start: '2026-10-04',
    location: 'Tech Tower',
    description: 'Learn to shoot campus events — then cover Night Market with the team.',
  },
  {
    title: 'Game Night',
    category: 'Internal',
    start: '2026-09-09',
    location: 'Student Center',
    description: 'Board games, snacks, and a low-key night to actually know your cohort.',
  },
  {
    title: 'Fall Retreat',
    category: 'Internal',
    start: '2026-09-21',
    location: 'Camp Sunshine',
    description: 'A weekend off campus to plan the year, reset, and build the team.',
  },
  {
    title: 'Cultural Potluck',
    category: 'Internal',
    start: '2027-03-22',
    location: 'Student Center',
    description: 'Bring a dish from home and share the story behind it with the GTIA family.',
  },
];
