# GTIA events: Form + Sheet

Members send events, with a photo if they like, through a Google Form. One officer ticks a box in a Google Sheet. The website shows what is ticked.

- [For the officer](#for-the-officer): no technical knowledge needed.
- [One-time setup](#one-time-setup): about 30 minutes.
- [Handing over](#handing-over) and [If something looks wrong](#if-something-looks-wrong).

## For the officer

Open the **GTIA Events** Sheet and stay on the **Review** tab.

| To | Do this |
| --- | --- |
| Approve an event | Read the row, then tick **Approved** |
| Change an event | Edit the row |
| Take an event off the website | Untick **Approved** |
| Add an event yourself | Use the Form, or fill in the next empty row and tick it |
| Repeat last year's event | Add it as a new event with the new date |
| Use the Photo dropdown instead of the upload | Untick **Use upload** |
| Delete spam | Right-click the row number, then delete the row |

The **Status** column says whether a row is on the website, and what is missing if it isn't. Changes take a few minutes to appear, then refresh the website.

Before you tick, check that:

- the date and year are right, and events over several days have a **Last day**;
- there are no home addresses, door codes or private meeting links (**internal events are public too**);
- any link goes where it claims to. Anyone with the Form can submit one.
- the uploaded photo is fine to be public: it fits the event, the people in it would be happy to be shown, and it has no door codes, name badges or screens. If there is no preview, open it from the Form's Responses.

About uploaded photos:

- They are private until you tick **Approved**. The website then gets a smaller copy without location or other hidden details. **Photo status** says when it's up.
- Unticking **Approved** or **Use upload**, or deleting the row, deletes that copy. Someone who already saw it may keep seeing it for up to a day, and anyone could have saved it.
- The originals stay in the club's Google Drive, private, until someone deletes them there. Their file names contain the uploader's name, so don't share that folder.

Please don't type in the Status or photo status columns, edit the Public tab, or add, remove or move columns.

To hear about new submissions, open the Form as the club account, go to **Responses**, open the three-dot menu and choose **Get email notifications for new responses**.

## One-time setup

Use the club's own Google account, not a personal or gatech.edu one. The script keeps running as whoever set it up, and **it can read every file in that account's Drive**, because that is the only way Google lets it read uploads.

**That account's email address is public once a photo is approved.** Google shows a file's owner to anyone who opens the photo's Drive page, and that can't be fixed in the script. So use an address the club is happy to publish.

### 1. Create the Form and Sheet

1. Go to https://script.google.com and choose **New project**.
2. Replace everything in the editor with the contents of `Setup.gs`, then save. In **Project Settings**, tick **Show "appsscript.json" manifest file in editor**. Back in the editor, replace that file with this folder's `appsscript.json` and save.
3. Choose **setup** in the function menu and press **Run**.
4. Allow the permissions, and tick **Select all** when Google lists them. Google may say it hasn't verified the app, because the app is the script you just pasted. Choose **Advanced**, then continue to the project.
5. The log ends with three links: the Form to share, the Form's settings, and the Sheet. Run **showLinks** to see them again.

If it says **Stopped**, don't share anything. Pass the message to whoever maintains the site. Delete the half-made GTIA Events Sheet before running it again.

### 2. Publish the Public tab, and only that tab

1. In the Sheet, choose **File > Share > Publish to web**.
2. Change **Entire Document** to **Public**, and **Web page** to **Comma-separated values (.csv)**.
3. Open **Published content & settings**. Make sure only **Public** is selected and **Automatically republish when changes are made** is on.
4. Press **Publish** and copy the link.

Then check privacy in a private browser window:

- The link downloads a CSV with eight columns and no names of submitters.
- With the number after `gid=` changed to `0` (the Review tab), the link **does not** show data. If it does, the whole document is published: stop publishing and repeat this step.

Never share the Sheet as "Anyone with the link". Share it with the officer only.

### 3. Check the Form

Open the Form link in a private window. Until step 4 it should open without signing in. If it asks you to sign in, open the Form's settings and set responders to **Anyone with the link**.

Send a test event. It should appear in Review, unticked. Delete that row afterwards.

### 4. Switch on photo uploads

After this, members need a Google account (any account) to use the Form.

1. Open the Form's settings link. Under the Photo question, add a question of type **File upload** called **Event photo**. Allow only **Image**, **1** file, up to **10 MB**. Leave it optional.
2. In Apps Script, choose **enableUploads** and press **Run**. Allow the permissions, ticking **Select all**. It first checks that Google will serve a shared image, and changes nothing if not.
3. Test with a photo taken upright on a phone, before sharing the Form:
   - It appears in Review with a preview and **Private until approved**.
   - Tick it. Within a minute or two Photo status says **On website**, and the Public tab's photo starts with `drive:`.
   - The photo is the right way up on the website.
   - Untick it. The `drive:` value disappears from Public. Delete the row.

To add uploads to a project set up before they existed, replace both files as in step 1, then do this step. Don't run setup again.

### 5. Connect the website

Paste the CSV link into `gtia-frontend/src/data/eventsSource.js`:

```js
export const EVENTS_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv";
```

Check it with `npm run dev`, then push to `main` to deploy. This is the only deploy needed. From then on `events.json` is not used.

## Handing over

- Pass on the club Google account, including its recovery email and phone.
- Share the Sheet with the new officer and remove the old one.
- Turn on email notifications for the new officer.
- Keep the club account. The automatic import runs as that account and stops if it is deleted or loses access.

## If something looks wrong

| Problem | Fix |
| --- | --- |
| A submission isn't in Review | In Apps Script, run **importResponses**. It picks up anything missed and is safe to repeat |
| A ticked event isn't on the website | Read its Status, wait a few minutes, then refresh |
| A submission arrived with a blank date or type | The answer couldn't be read. Look it up in the Form's Responses and fill it in |
| Photo status stays on Getting ready, or says Could not | It retries every hour. To retry now, run **catchUp**. If that logs an error, pass it to whoever maintains the site |
| An approved upload shows a plain blue header | Read its Photo status. If it says On website, check the copy wasn't deleted from Drive, then untick and tick the event |
| A photo was not taken down | Run **catchUp** and read the log. Photos are left as they are while the Status column is broken |
| The upload question was deleted and added again | Run **enableUploads** again |
| An error mentions scopes or permissions | Check **Overview** lists six OAuth scopes, two of them for Drive. If not, paste and save `appsscript.json` again. Then run **enableUploads** and tick **Select all** |
| Status shows `#REF!` | Something was typed in the Status column. Delete what was typed |
| The website says it couldn't load events | Check that Public is still published and its first row and formulas are intact |

## For developers

- **New photo choice:** put the file in `gtia-frontend/public/` (about 900px wide), add its name to `PHOTOS` in `gtia-frontend/src/lib/eventsSheet.js`, then add the same name to the Form's Photo question, to the Photo dropdown in Review and to `PHOTOS` in the Apps Script project.
- **Renaming a type or photo:** the names must match in those same places. Question wording can be changed freely.
- **Submitted text is untrusted:** keep writing it through `asText()` in `Setup.gs`, or Sheets will run it as formulas.
- **Never trust the Sheet for file ids:** the script can read the whole Drive and Sheet editors can type anything. It only publishes ids it received from the Form, recorded in script properties.
- **Keep the scopes narrow:** `drive.readonly` reads uploads and `drive.file` manages the copies. Adding `DriveApp` or the full `drive` scope would let the script change every file.
- **Photo hosting is the fragile part:** Google doesn't promise that `lh3.googleusercontent.com/d/<id>` links keep working. If they stop, cards fall back to the blue header and `photoUrl` in `eventsSheet.js` is the place to change.
