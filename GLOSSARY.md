# Agent Team Improvement

Language for improving an **agent team** as a unit, using real task outcomes, rather than tuning individual agents. It covers the loop from a failed team run to a verified, adopted team revision.

## The team and its yardstick

**Agent Team**:
A fixed roster of agents with distinct roles that complete a task class together.
_Avoid_: multi-agent system, swarm, crew

**Team Definition**:
The versioned description of an agent team: its roles, responsibilities, instructions, skills, permitted tools, and handoff rules.
_Avoid_: team config, prompt set

**Evaluation Suite**:
The protected set of task cases and acceptance criteria against which an agent team's outcomes are measured. It is never modified by an improvement cycle.
_Avoid_: test set, benchmark

**Baseline**:
The recorded results, costs, and human interventions of the current team definition on the evaluation suite, used as the reference for comparing any candidate.

**Held-out Case**:
An evaluation case that is fixed, protected, and hidden from the agent proposing changes, so that improvements cannot be tuned to it.
_Avoid_: hidden test, secret case

## Runs and diagnosis

**Team Run**:
One execution of the agent team on a single task, from trigger to final outcome, including every handoff between roles.
_Avoid_: session, trace, episode

**Run Record**:
The stored account of a team run: outcomes, interactions, cost, latency, and human interventions.
_Avoid_: log

**Diagnosis Report**:
The account of why a team run failed or was inefficient, written as a timeline of the run with every statement labelled as an observation, a hypothesis, or a verified finding.
_Avoid_: post-mortem, analysis

**Observation**:
A statement about a team run that is directly supported by evidence anchors.

**Hypothesis**:
A proposed explanation of a team failure that has not yet been experimentally confirmed. It names the suspected role, handoff, coordination, or external dependency.

**Verified Finding**:
A hypothesis that has been confirmed by an experiment, such as a replay or probe of the team run.

**Evidence Anchor**:
A pointer to the exact place in a run record (a message, a tool call, a handoff) that supports a statement in a diagnosis.

## The improvement cycle

**Improvement Cycle**:
One pass from an improvement request to an adopted, rejected, or inconclusive team revision. It is the unit of work a developer opens, works through, and closes.
_Avoid_: optimization run, tuning job

**Change Scope**:
The human-approved limits on what an improvement cycle may modify: which roles, and whether instructions, skills, tools, or handoff rules.
_Avoid_: permissions, allowlist

**Budget**:
The human-approved limits on an improvement cycle's wall-clock time, token cost, and number of candidate iterations.

**Cycle Record**:
The retained account of a finished improvement cycle: its diagnosis, every candidate tried, why each was rejected or left inconclusive, and the questions left for a human.
_Avoid_: cycle log, history

**Integration Boundary**:
The documented seam through which an externally maintained agent team supplies run records to the improvement capability and executes candidates in a controlled test setting, without the live team, its runtime, or its credentials changing hands.
_Avoid_: adapter, connector, plugin

**Team Revision**:
A proposed change to a team definition, possibly spanning several roles, that addresses a defined problem.
_Avoid_: patch, update, candidate team

**Candidate**:
A team revision under evaluation, not yet adopted.

**Verification Report**:
The team-level comparison of a candidate against its baseline on the evaluation suite, including regressions, cost, and latency, with a recommended verdict.
_Avoid_: eval report, scorecard

**Verdict**:
The recommended outcome for a candidate: adopt, reject, or inconclusive. A human confirms it.

**Regression Case**:
A task case, derived from a confirmed team failure, that is added to the evaluation suite so the same failure is caught in later cycles.
_Avoid_: test case, fixture

## Requirements analysis

Terms for analysing a requirement with the person who brought it, and for the document the analysis produces.

**Requirement**:
A scenario described from the user's side: the user's series of actions and the result they accomplish, in the spirit of a user story.
_Avoid_: User problem, real need

**Function**:
What the system provides seen as a black box: the output it gives for the user's input, so that the user can reach their business purpose.
_Avoid_: Feature, capability

**System Specification**:
The non-functional description of a function, such as performance, concurrency and security. It is written from the user's side and must be aligned with the user.
_Avoid_: System rule, non-functional requirement

**Solution**:
The "how": the concrete technical means of meeting a requirement, decided by the Requirement Carrier and not part of the Requirements Analysis Document.
_Avoid_: Implementation, design

**Requirement Carrier**:
The party that decides on the Solution and carries it out.

**Requester**:
The person who brings a requirement to the analysis, often phrased as a Solution.
_Avoid_: User (when the person is meant), customer

**Requirements Analysis**:
Helping the Requester discover the Requirement, the Function and the System Specification by working through four questions: who the user is, what problem is solved, how the user solves it, and what the best experience is once it is solved.
_Avoid_: Intake, triage

**Requirements Analysis Document**:
The product of a Requirements Analysis: the Requirement, the Function, the System Specification, and the criterion of task success, each traceable to the Requester's own words.

**XY Problem**:
The situation in which a Requester states a Solution instead of a Requirement and the analysis follows the Solution.
_Avoid_: Solution-first request
