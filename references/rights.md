# Asset rights

Sigill records the exact file, version, rights holder, client, delivery channel, source terms, date and written evidence. Check self-hosted webfonts, hosted services, app embedding, print, audiovisual use, redistribution and modifications for the intended use. Verify commercial contracts against the specific account and project. Check stock imagery, music, likenesses, text, 3D models and dependencies. For a system stack, record that no font binary ships.

When evidence is missing tell the user which file and use need approval, the missing document and the cleared replacement available now. Reopen review when the medium, client or version changes. Use the [register template](../examples/rights.template.json); use external:<name> for remotely delivered assets. Run `node scripts/audit-rights.mjs <delivery-folder> <register.json>`. Exit 0 means the supported inventory checks passed, 1 means findings and 2 means invocation error. A person reviews license scope and validity.

[SIL OFL](https://openfontlicense.org/) · [Adobe webfont licensing](https://helpx.adobe.com/fonts/web/font-licensing/webfont-licensing.html) · [Google Fonts](https://developers.google.com/fonts/).
