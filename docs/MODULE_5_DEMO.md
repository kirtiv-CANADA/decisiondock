##### \# Module 5: How to Test and Demonstrate DecisionDock

##### 

##### \## Prerequisites

##### 

##### Modules 1–4 should be working:

##### 

##### \- Dashboard and live Jira/Confluence data

##### \- Decision scanning and findings

##### \- Evidence and activity history

##### \- DecisionDock actions: Assign Owner, Mark as Reviewed and Link Issue

##### 

##### After deploying Module 5, upgrade the existing Forge installation so the new permissions and event triggers take effect:

##### 

##### ```powershell

##### forge install --upgrade

##### ```

##### 

##### Open DecisionDock from your Jira site and confirm that the \*\*Dashboard\*\*, \*\*Reports\*\*, \*\*Automation\*\*, \*\*Export\*\*, \*\*Data\*\* and \*\*Scan\*\* tabs are available.

##### 

##### \---

##### 

##### \## 1. Reports — Jira JQL

##### 

##### 1\. Open \*\*Reports\*\*.

##### 2\. Leave all filters empty and select \*\*Run report\*\*.

##### 3\. Check that the report displays the JQL used, the matching Jira issues and the report summary.

##### 4\. Try a custom JQL query in the Advanced JQL box:

##### 

##### ```jql

##### project = YOUR\_PROJECT\_KEY ORDER BY created DESC

##### ```

##### 

##### Replace `YOUR\_PROJECT\_KEY` with a project key that exists on your Jira site.

##### 

##### 5\. Run the report and check that the displayed JQL matches your query.

##### 6\. Try an invalid query, for example:

##### 

##### ```jql

##### project = YOUR\_PROJECT\_KEY AND status = Nope AND

##### ```

##### 

##### 7\. Confirm that DecisionDock displays a readable Jira error and remains usable.

##### 

##### \### Verified test results

##### 

##### \- \*\*Default report:\*\* Passed. The report returned 100 issues and displayed the JQL used, issue table and summary counts.

##### \- \*\*Custom JQL:\*\* Passed. A valid query returning no matches displayed an appropriate empty state.

##### \- \*\*Invalid JQL:\*\* Passed. Jira returned an HTTP 400 error with a readable explanation; the app did not crash.

##### 

##### \### Additional filter tests

##### 

##### The following are useful additional checks, but should not be described as verified until tested on your site:

##### 

##### \- Enter a valid status, such as `To Do`, and check that matching issues are returned.

##### \- Enter `Unassigned` as the assignee and check the results.

##### \- Confirm that Advanced JQL takes precedence over the individual filter fields.

##### \- Find the MongoDB implementation issue and check whether its DecisionDock result shows a \*\*Conflict\*\* badge.

##### 

##### \---

##### 

##### \## 2. Events — Changes Since the Last Scan

##### 

##### 1\. Open \*\*Automation\*\*.

##### 2\. Find the \*\*Changes since the last scan\*\* counter.

##### 3\. In Jira, edit the summary of an issue that is relevant to a decision.

##### 4\. Return to DecisionDock and refresh the Automation view.

##### 5\. Check whether the counter increases and the event appears in the activity list.

##### 6\. Select \*\*Run scan now\*\* and check whether the counter resets.

##### 

##### \### Verified test result

##### 

##### \*\*Jira issue update event: Passed.\*\*

##### 

##### The summary of Jira issue `CLSD-6` was changed to:

##### 

##### `Implement MongoDB database integration - Event Test`

##### 

##### DecisionDock displayed the event:

##### 

##### `Jira issue updated CLSD-6: Implement MongoDB database integration - Event Test`

##### 

##### The event appeared in the Automation activity list.

##### 

##### \### Additional event tests

##### 

##### \- Edit a Confluence page and independently verify whether the page-update event appears.

##### \- Change only an issue's status and check whether the event is ignored as intended.

##### \- Confirm the counter resets after running a scan.

##### 

##### The Confluence page-update trigger is configured, but its live event delivery has not yet been independently verified.

##### 

##### \### If events do not appear

##### 

##### 1\. Confirm that the Forge app has been upgraded:

##### 

##### ```powershell

##### forge install --upgrade

##### ```

##### 

##### 2\. Check recent Forge logs:

##### 

##### ```powershell

##### forge logs

##### ```

##### 

##### 3\. Inspect the logged event payload. For the Confluence trigger, verify which fields contain the page ID and title.

##### 4\. Confirm that the trigger is deployed and the app is installed in the relevant Atlassian site.

##### 

##### \---

##### 

##### \## 3. Automation — Suggest an Owner

##### 

##### \### Prepare a test decision

##### 

##### Create or use an approved Confluence decision that has no `Owner:` line and has a related Jira issue with an assignee.

##### 

##### For example:

##### 

##### ```text

##### Decision: Automation Test Ownership

##### Status: Approved

##### Technology: Automation Test

##### Description: Temporary test decision for verifying DecisionDock's Suggest Owner automation.

##### ```

##### 

##### Run a scan so DecisionDock can identify the missing owner.

##### 

##### \### Apply an owner suggestion

##### 

##### 1\. Open \*\*Automation\*\*.

##### 2\. Enable \*\*Suggest an owner\*\*.

##### 3\. Run the automation.

##### 4\. Check the suggested owner. The suggestion should be based on an associated Jira issue's assignee.

##### 5\. Select \*\*Apply\*\*.

##### 6\. Check the Dashboard and Automation history.

##### 

##### \### Verified test result

##### 

##### \*\*Suggest Owner: Passed.\*\*

##### 

##### The test decision was associated with Jira issue `CLSD-4`. DecisionDock suggested the issue's assignee, and applying the suggestion set the DecisionDock owner to `Mitch Davis`.

##### 

##### The Dashboard then showed:

##### 

##### \- Missing Owner count reduced to 0.

##### \- The test decision displayed its assigned owner.

##### \- Its finding was re-evaluated and displayed as \*\*Aligned\*\*.

##### \- Automation history recorded the applied owner suggestion.

##### 

##### \*\*Important:\*\* This action updates the owner override stored by DecisionDock. It does not change the actual assignee of the Jira issue.

##### 

##### \### Jira comment suggestion — additional test

##### 

##### The \*\*Offer a Jira comment on conflicts\*\* option is an additional workflow to test on a disposable test issue.

##### 

##### 1\. Enable the option.

##### 2\. Use a suitable test conflict.

##### 3\. Apply the comment suggestion.

##### 4\. Verify directly in Jira whether the comment was created.

##### 5\. Check whether DecisionDock records the action in its history.

##### 

##### Do not claim this workflow has passed until the Jira comment and corresponding history entry have both been verified.

##### 

##### Also check the behaviour of comment suggestions after a conflict is marked as reviewed. Do not assume that marking a finding as reviewed removes the underlying conflict.

##### 

##### \---

##### 

##### \## 4. Export — CSV Audit Files

##### 

##### 1\. Open \*\*Export\*\*.

##### 2\. Select an export type.

##### 3\. Select \*\*Create CSV\*\*.

##### 4\. Check the row count and CSV preview.

##### 5\. Select \*\*Download\*\*.

##### 6\. If the browser blocks the download inside Jira, select \*\*Copy\*\*, paste the contents into a text editor and save the file with a `.csv` extension.

##### 7\. Open the CSV in Excel or Google Sheets.

##### 

##### \### Verified export results

##### 

##### All five CSV export types were tested:

##### 

##### | Export | Result |

##### |---|---|

##### | Automation log | Passed |

##### | Findings | Passed |

##### | Decisions | Passed |

##### | Evidence | Passed |

##### | History | Passed |

##### 

##### The exported data was checked against the corresponding DecisionDock records.

##### 

##### For example, the Findings export included the OAuth 2.0 forgotten finding, the PostgreSQL conflict, the OpenAPI aligned finding and the Automation Test Ownership aligned finding.

##### 

##### Check these fields when reviewing your exports:

##### 

##### \- CSV header names

##### \- Decision names and finding types

##### \- Related Jira issue keys

##### \- Owner and linked issue information

##### \- Reviewed state

##### \- History action names and timestamps

##### 

##### \### Additional formula-protection test

##### 

##### A further security test can be performed using a disposable Jira issue whose summary starts with:

##### 

##### ```text

##### =1+1

##### ```

##### 

##### Scan and export the relevant data. Inspect the CSV in a text editor and confirm that the value is protected against spreadsheet formula execution, for example by a leading apostrophe.

##### 

##### This formula-injection test has not yet been independently verified.

##### 

##### \---

##### 

##### \## 5. Suggested Short Demo Video (60–90 seconds)

##### 

##### Keep the demonstration focused on the problem DecisionDock solves: connecting documented decisions to Jira delivery work.

##### 

##### \*\*0–15 seconds — Dashboard\*\*

##### 

##### \- Show the Dashboard.

##### \- Briefly explain the decision findings: Conflict, Missing Owner, Forgotten and Aligned.

##### 

##### \*\*15–35 seconds — Reports\*\*

##### 

##### \- Open Reports.

##### \- Run a report or show a saved test result.

##### \- Point out the JQL and the conflict indicator.

##### 

##### \*\*35–60 seconds — Automation\*\*

##### 

##### \- Open Automation.

##### \- Show the event counter and activity list.

##### \- Show the Suggest Owner workflow and its applied result.

##### \- Point out the automation history.

##### 

##### \*\*60–80 seconds — Export\*\*

##### 

##### \- Open Export.

##### \- Show a CSV preview and one exported audit record.

##### 

##### \*\*80–90 seconds — Closing\*\*

##### 

##### Use this closing line:

##### 

##### > DecisionDock keeps decisions connected to delivery. It helps teams spot conflicts, missing ownership and forgotten decisions before they become delivery problems.

##### 

##### \### Recording checklist

##### 

##### \- Use demo data that does not expose unrelated customer, legal or personal information.

##### \- Hide private site details and any credentials or tokens.

##### \- Do not imply that DecisionDock changes Jira assignees or creates native Jira issue links when demonstrating its app-side actions.

##### \- Describe the current decision engine as rule-based; do not claim AI-powered semantic analysis.

##### \- Demonstrate only workflows that have actually been tested.

##### 

##### \---

##### 

##### \## Test status summary

##### 

##### | Feature | Current status |

##### |---|---|

##### | Reports — default JQL | Passed |

##### | Reports — custom JQL and empty state | Passed |

##### | Reports — invalid JQL handling | Passed |

##### | Reports — individual status and assignee filters | Additional testing |

##### | Jira issue update event | Passed |

##### | Confluence page update event | Configured; live test pending |

##### | Suggest Owner automation | Passed |

##### | Jira comment automation | Additional testing |

##### | CSV exports — all five types | Passed |

##### | CSV formula-injection protection | Additional testing |

##### 



