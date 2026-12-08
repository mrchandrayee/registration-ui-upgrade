# Registration UI Upgrade — Episode 2

Runnable HTML/CSS/JavaScript reconstruction of the supplied 60.1-second video.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Video content recreated
- Header: `EPISODE - 2`, `REGISTRATION UI UPGRADE`, `HTML | CSS | JS`
- Basic Registration UI:
  - Left blue-purple illustration rail
  - `Create your account` heading and helper text
  - Full Name, Email Address, Password, Confirm Password
  - Password visibility controls
  - Terms & Conditions checkbox
  - Create Account, Sign In, OR, Google and Apple buttons
- Premium Registration UI:
  - Purple illustration panel with `Get Started With Us` and journey copy
  - Registration form with Google/Apple buttons
  - Floating labels, password visibility, terms checkbox and gradient Sign Up button
  - Pointer-follow movement on the illustration
- Closing footer: `FOLLOW FOR MORE UI INSPIRATION`, `NEXT EPISODE`, `FORGOT PASSWORD & OTP VERIFICATION UI UPGRADE`

## Visible code details
The screen's premium HTML panel shows `.screen` / `.register` style structure, `.art`, `.form`, `.inner`, `.social`, `.or`, `.field`, `#r-name`, `#r-email`, `#r-pw2`, `.eye`, `.err`, `.btn` and submit form elements.
The premium CSS panel shows:
- `--grad`, `--indigo`, `--lbl`, `--err` style variables
- `shell` with white background, 28px radius and soft shadow
- `.art` gradient panel
- `.form` padding
- `.btn:hover` background-size and shadow
- focus borders and shadows
The JavaScript panel visibly uses pointer movement on `.art` and calculates X/Y offsets from the element bounding rectangle to move an illustration.

Some code-panel text is too small for reliable character-by-character transcription. This project preserves readable labels, UI structure, and visible design behavior while completing the remaining code as a working implementation. It is not a byte-for-byte copy of every original source line.

## Backend status
Front-end demo only. Registration, social OAuth, Sign In, password recovery, OTP, database, and email verification are not connected to a backend.
