# Academic Learning Workspace (CMS V5)

Open `/learn` to search published academic learning guides, E-books by category and academic practice. The explorer uses the published CMS and publisher URLs; there is no new server-side search endpoint. It also works with the default academic library before a custom CMS publication.

Visitors can bookmark the resources, create a 40-item checklist with completion progress, write up to 5,000 characters of study notes, download their notes and revise from the published general academic question bank in flashcard format. There is a clear-data control. Bookmarks, task list and notes remain in the current browser's localStorage, with no server or account synchronization. Do not store personal information there. Storage permission/capacity problems are surfaced. None of these controls changes the existing analytics or authentication flows.

Admin `/admin/cms` → Study desk: toggle the workspace or each optional tool and edit the workspace title and description. Existing CMS JSON remains compatible and defaults to enabled. Save draft or publish as before; imported and backed up settings are validated. No database migration, account access, SMTP changes, or new paid services are needed. Turning features off hides them without deleting locally saved data. Legacy nonacademic portal content is unchanged.
