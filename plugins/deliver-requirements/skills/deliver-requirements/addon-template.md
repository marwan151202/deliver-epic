# deliver-requirements add-on

Read at the start of every `/deliver-requirements` run. What it says overrides the plugin's defaults. Paths are relative to the product's root.

## Documents

A pattern matches the live file, never one under an archive folder.

- BRD: `<path or pattern, such as requirements/BRD/<Product> - BRD - V*.md>`
- PRD: `<path or pattern>`
- Backlog: `<path or pattern>`
- Sprints: `<path or pattern, such as delivery/sprint-*/sprint-*.md>`

## Folders

- Archive: `<the archive folder of each document, such as an archive/ folder beside it>`
- Reports: `<folder for the change reports, such as requirements/changes/>`

## Versions

- <the rule, such as: one minor version per run for each document that changes; the version is in the file name and in the header's Version row>

## Context sources

- Frontend code: `<folder>`
- Backend code: `<folder>`
- API description: `<Swagger or OpenAPI file, or URL>`
- Test environment: `<URL>` (read only)
- Test database: database `<name>`, reached with `sqlcmd` through the environment variables `SQLCMDSERVER`, `SQLCMDUSER` and `SQLCMDPASSWORD` (never write their values here). Read only.
- Other: `<decision logs, glossary, research, bugs file>`

## House format skills

- BRD: `<skill name, such as to-brd>`
- Backlog: `<skill name, such as to-backlog>`
- Sprints: `<skill name, such as to-sprint>`

## Default models

`Session default` unless a line below names one. The run asks you every time, with these as the recommended choice.

- Writer: `<model>`, effort `<effort>`
- Reviewer: `<model>`, effort `<effort>`

## House rules

- <anything every change must respect, such as: the product owner is the only approver; no dates in plans>
