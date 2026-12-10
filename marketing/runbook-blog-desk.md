# Blog desk: how the scheduled blog run is carried out

The scheduled task "Guide India Tours blog desk" wakes the owner's working Claude Code session on this repository on Tuesdays and Fridays at 07:17 New York time. The session that is woken is the **desk**.

The owner asked for posts to be published automatically. Pushing the branch, opening the pull request and merging it once the `verify` check is green are pre-authorised for this run, and `autopublish` in `marketing/config.json` says the same. Nobody is watching: decide, do not ask, and finish with the short report.

Why the task fires into the working session: a schedule that starts a brand-new session gives it no repository unless one was picked for the task in the Claude app, so that session can write a post but cannot push it. This happened on the first test run, on 10 December 2026. "Set up" in `marketing/README.md` says how the owner can switch to stand-alone runs.

The desk does not write the post. A long working session carries a large context, which makes every step slower and dearer, so the desk gives the writing to a helper that starts clean, has the draft checked by a second helper, reads it once, and publishes.

1. **Is the desk free?** Run `git fetch -q origin main`, then `git status --short` and `git rev-list --count origin/main..HEAD`. If any file is modified or untracked, or the count is not 0, the owner's work is in progress on the branch. Touch nothing, report "blog run skipped: work in progress on the branch" and stop.
2. **Start clean and ask the cap.** `git checkout -q -B <the branch this session develops on> origin/main`, `npm ci --no-audit --no-fund`, then `node marketing/scripts/guard.mjs --blog --cap`. Exit code 3 means the weekly cap is reached: say so in one line and stop. No notification.
3. **Sources folder.** Make a new empty folder in your scratchpad, for example `<scratchpad>/blog-run-<date>/sources`. The writer saves its sources there, and nothing else goes in it.
4. **Writer.** Start one `general-purpose` agent, in the foreground, with this brief (fill in the two paths):

   > You are the Guide India Tours blog writer. Work in `<repository path>` on the branch that is checked out. Do not switch branches, push, or open a pull request. Follow `marketing/runbook-blog.md` steps 1a to 6 exactly (step 1 and the cap check of step 3 are already done), saving your sources in `<sources folder>`. Then run the quotation check of step 7 and fix what it reports. You cannot start a fact-checker yourself, so stop there and hand back: the post's path, its title, the sources you used, and anything you were unsure about. Load WebSearch and WebFetch with ToolSearch if they are not already available. Nobody is watching: do not ask questions.

   If the writer held ideas because their sources could not be reached and wrote no post, go to step 8 with the backlog change alone.
5. **Fact check.** Start the `fact-checker` agent with the post's path and the sources folder. Ask it to check every number, every quotation and every claim about the company against those files, `marketing/facts.md` and the data files, and to return PASS or a numbered list of fixes. Then read the post once yourself, as the owner would: it goes out under the company's name. Add what you find to the list.
6. **Fixes and gates.** Continue the same writer agent (SendMessage) with the fix list, or with "no fixes" if the verdict was PASS. Ask it to apply every fix, run the quotation check again, run step 8 of the runbook (every gate, including `qa:site` on the served build), stop the server it started, and commit as step 9 says. It hands back the gate results and the commit id. If a gate still fails after two attempts, remove the post, put the branch back on main (`git checkout -q -B <branch> origin/main`), report why and stop.
7. **Check the commit.** `git show --stat HEAD` must list only the files step 9 of the runbook allows. If it lists anything else, do not publish: report it.
8. **Publish.** Step 10 of the runbook, yourself: push, open the pull request, wait for `verify`, merge. Then `git fetch -q origin main && git checkout -q -B <branch> origin/main`, so the branch is ready for the owner's next task.
9. **Report.** Step 11 of the runbook, in the language the owner writes in. Send one push notification when a post went live (title and URL path) or when something failed and the owner has to act. None for "weekly cap reached" or "work in progress".

Never use an API key, never weaken a gate, never invent a fact, and never sign a post with a person's name.
