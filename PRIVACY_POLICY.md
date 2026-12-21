# DecisionDock Privacy Policy

**Effective date:** December 21, 2026  
**Application:** DecisionDock for Atlassian Jira and Confluence  
**Operator:** Independent developer of DecisionDock  
**Support and privacy enquiries:** [GitHub repository issues](https://github.com/kirtiv-CANADA/decisiondock/issues)

## 1. Overview

DecisionDock is an Atlassian Forge app that helps teams monitor whether documented decisions in Confluence remain connected to implementation work in Jira. It uses rule-based analysis to identify possible conflicts, missing decision owners, decisions without linked implementation work, and apparently aligned work.

This policy explains what information the app accesses and processes when an Atlassian site administrator installs and uses it.

## 2. Information the app accesses

Depending on the features used and the permissions granted by the site, DecisionDock may access:

- Confluence page content and page metadata needed to identify structured decision information, such as decision name, status, technology, owner, and source page.
- Jira project and issue information needed to compare decisions with implementation work, including issue keys, summaries, descriptions, status, labels, and assignee information where available.
- Atlassian account display information associated with issue assignees when it is used to present or apply an owner suggestion.
- Information generated through use of the app, such as findings, evidence references, decision-to-issue associations, decision owner overrides, review states, automation activity, and audit history.

The app does not ask users for or store their Atlassian passwords.

## 3. How information is used

DecisionDock processes the information above to:

- Read structured decisions from Confluence pages.
- Compare decision information with relevant Jira issues using rule-based checks.
- Display findings and supporting evidence.
- Let users record app-level decision owners, link issues to decisions, and mark findings as reviewed.
- Provide reporting, event monitoring, automation suggestions, and CSV exports.

An owner assignment or issue association made inside DecisionDock is an app-level record. It does not, by itself, change the Jira issue assignee or create a native Jira issue link.

## 4. Storage and service providers

DecisionDock runs on Atlassian Forge. App-specific records, including decision overrides, findings, review states, and activity history, are stored using Forge app storage. Jira and Confluence information is accessed through Atlassian platform APIs under the permissions approved by the site administrator.

The app is not designed to sell personal information or use it for advertising. The decision analysis engine is rule-based and does not send customer content to an external AI model.

Atlassian operates the Forge platform and its underlying infrastructure under Atlassian's own terms and privacy practices. Use of Jira and Confluence is also subject to the customer's Atlassian agreements and policies.

## 5. Sharing and disclosure

DecisionDock does not operate a separate public directory of customer data. Information is used within the installed Atlassian app and may be included in CSV files when a user explicitly exports reports. Users are responsible for handling and sharing exported files appropriately.

Information may also be processed by Atlassian as the platform provider, or disclosed where required by applicable law.

## 6. Retention and deletion

DecisionDock stores app-specific records to support its features, including findings and activity history. The app's history is limited by its implementation. The site administrator should manage the app's installation and data lifecycle through Atlassian's app and site administration facilities.

If you have a question about a particular record or a privacy request, contact the developer through the support link above and include the app and site context without posting confidential issue or page content publicly.

## 7. Security

DecisionDock uses Atlassian Forge permissions and app storage. Access to Jira and Confluence information is subject to the permissions granted during installation and the installing site's access controls. No internet-connected service can guarantee absolute security; users should avoid placing secrets or highly sensitive information in decision pages or Jira issues solely for use by this app.

## 8. Children's privacy

DecisionDock is a business productivity app and is not designed for children.

## 9. Changes to this policy

This policy may be updated when the app's features, data practices, or legal requirements change. The latest version will be published in this repository with its effective date.

## 10. Contact

For privacy questions or requests, use the [DecisionDock GitHub support page](https://github.com/kirtiv-CANADA/decisiondock/issues).
