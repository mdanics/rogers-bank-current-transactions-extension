
Rogers has since re-added this feature.

----

Rogers Bank recently redesigned their web interface, removing the ability to download current transactions. This is a chrome extension to add that back.

## Security / How this extension works
Security is important when it comes to banking, so use this at your own risk.  That said, this extension uses Chrome's secure `declarativeNetRequest` APIs to simply modify your download request to Roger's API to remove the date range when triggering a transaction download request. In addition to adding an option to the download dropdown for making this feel native, and ensuring that past month downloads still work.

Interestingly enough, Rogers' backend still supports downloading 'current' transactions, so this simple modification works.

Your request is still handled exclusively by Rogers bank's servers. 

All code is available in this repo, and you should probably read through it before downloading a random extension that deals with your bank (at least that's what I would do).

## Installation
- Google how to install Chrome extension from Github (i.e. https://dev.to/ben/how-to-install-chrome-extensions-manually-from-github-1612).


### How to use
- Go to download transactions as you would normally
- Select format (csv/ofx) as you would normally
- New '[Ext] Current Transactions' option is visibile, select to get the current transactions.
  - I've prefixed with `Ext` in case Rogers eventually adds back the ability to download current transactions, to not cause any confusion / issues.

<img width="380" height="476" alt="image" src="https://github.com/user-attachments/assets/f434ac03-22d9-499d-8591-7136e74022d3" />

