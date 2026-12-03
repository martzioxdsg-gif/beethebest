# Generative production in Claude

Claude manages the brief, storyboard, approvals and take log. Use the available image tool or an authorized video provider to render. If rendering is unavailable, deliver the job description with status PENDING RENDER. For image-to-video, agree on the keyframe and the authorized HTTPS location before uploading it. Keep the identity, light, framing and wardrobe consistent. A sample shot holds the camera steady while the [master bee](../assets/bee-master.png) closes a notebook.

Use Node 20+. Copy the [job template](../examples/shot.json), replace its example image URL and choose kling or higgsfield. Plan works locally. Submit requires authorization for the provider and spend. Direct Kling uses KLING_API_KEY; the Higgsfield route uses HF_CREDENTIALS and its separately installed @higgsfield/client SDK with /v2 support. Verify current account and model availability before submitting.

```sh
node scripts/video-job.mjs plan examples/shot.json
node scripts/video-job.mjs submit shot.json shot-001.jsonl
node scripts/video-job.mjs status KLING_TASK_ID
```

Give each paid attempt its own receipt. On interrupted submission, reconcile the provider queue before retry. Direct Kling polling uses the accepted ID. The Higgsfield SDK waits for its result. Protect receipt URLs. Decode returned media before marking delivery.

Compare a tracking shot, a mascot action and a loop on identical inputs. Prespecify budget and take limit. Blind the review and measure silhouette drift, continuity, usable seconds, elapsed time and cost per usable second. [Kling](https://kling.ai/document-api/apiReference/model/imageToVideo) · [Higgsfield](https://open.higgsfield.ai/models/kling-video/v3.0/std/image-to-video/api-reference).
