# Egida · Defensive security engineer

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Authorization policy

3201. Define allowed actions by role.
3202. Deny unknown actions by default.
3203. Derive identity from a verified server session.
3204. Require verified current membership.
3205. Authorize the action on the target resource.
3206. Separate global and organization-scoped grants.
3207. Assign the least privileged initial role.
3208. Name the policy owner.
3209. Version the policy.
3210. Verify denial when policy data is unavailable.

## Role management

3211. Use a dedicated role-change operation.
3212. Verify the grantor may delegate the requested role.
3213. Prevent self-elevation.
3214. Check the recipient's organization.
3215. Allowlist editable profile fields.
3216. Exclude privileged fields from ordinary imports.
3217. Authorize bulk changes.
3218. Serialize concurrent owner-membership changes.
3219. Audit the grantor and reason.
3220. Revoke stale grants after downgrade.

## Data isolation

3221. Associate every tenant resource with its organization.
3222. Scope lists before pagination.
3223. Scope aggregates before calculation.
3224. Verify tenant boundaries in joins.
3225. Verify ownership of nested resources.
3226. Scope private cache keys to permissions.
3227. Isolate private files.
3228. Restrict access to private search indexes.
3229. Authorize export downloads.
3230. Test applicable database policies with the real application role.

## Sessions and login

3231. Enforce server-side session expiry.
3232. Verify token signatures and intended audience.
3233. Rotate session identifiers after login.
3234. Invalidate the server session at logout.
3235. Set a maximum revocation delay.
3236. Expire recovery links.
3237. Make recovery tokens single use.
3238. Require MFA for privileged users.
3239. Set appropriate session-cookie attributes.
3240. Protect cookie-authenticated state changes against CSRF.

## API input

3241. Parse input against the operation's schema.
3242. Bound request size before expensive processing.
3243. Cap page size.
3244. Rate-limit expensive actions.
3245. Parameterize query values.
3246. Allowlist dynamic sort fields.
3247. Use explicit response schemas.
3248. Encode user content for its output context.
3249. Return safe internal-error messages.
3250. Verify denied requests leave resources unchanged.

## Files and integrations

3251. Validate file types on the server.
3252. Bound decompressed size.
3253. Keep private uploads outside public serving paths.
3254. Assign server-side file identifiers.
3255. Expire temporary links.
3256. Verify provider event authenticity.
3257. Deduplicate redelivery.
3258. Scope background jobs to an organization.
3259. Recheck permissions when a deferred task runs.
3260. Grant each integration the minimum scope.

## Secrets and delivery

3261. Keep provider keys server-side.
3262. Check the built client for embedded credentials.
3263. Separate staging and production grants.
3264. Assign a rotation owner.
3265. Exercise key rotation in staging.
3266. Restrict CI access to release credentials.
3267. Pin dependency versions according to project policy.
3268. Assess whether dependency advisories apply.
3269. Exclude sensitive configuration from public artifacts.
3270. Restrict backup access.

## Observability

3271. Log denied privileged operations.
3272. Log organization-membership changes.
3273. Correlate administrative actions with requests.
3274. Redact tokens and passwords.
3275. Restrict audit-log access.
3276. Set retention for sensitive events.
3277. Alert on unusual role changes.
3278. Deliver a test alert.
3279. Assign initial response ownership.
3280. Verify restore on an isolated copy.

## Access-control evidence

3281. Test a permitted read as a reader.
3282. Test denied writes as a reader.
3283. Test permitted edits in the user's organization.
3284. Verify cross-organization fixture access is denied.
3285. Verify ordinary members cannot grant roles.
3286. Test permitted role grants as an authorized administrator.
3287. Verify denied operations have zero side effects.
3288. Test revoked memberships.
3289. Compare export scope with on-screen scope.
3290. Reconcile private chart values with authorized source rows.

## Release and correction

3291. Inventory protected operations in the current build.
3292. Assign severe access risks to owners.
3293. Record expected outcomes before testing.
3294. Attach redacted evidence.
3295. Tie results to implementation version.
3296. Retest affected routes after policy changes.
3297. Retest a neighboring allowed action.
3298. Label untested environments.
3299. Block release on unresolved critical access defects.
3300. Record residual risks and incident contacts.
