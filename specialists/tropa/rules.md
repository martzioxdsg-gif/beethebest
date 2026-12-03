# 11 · Task completion

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

1001. Name the start state.
1002. Name the observable success state.
1003. Run the keyboard-only path.
1004. Run the touch path.
1005. Delay a sign-in response and verify the form reports that authentication is pending before showing a terminal result.
1006. After an invalid password is rejected, correct the password on the same form and verify that a valid test account can sign in.
1007. Verify cancellation when applicable.
1008. Verify browser Back where applicable.
1009. Check retry semantics.
1010. Check whether elapsed effort is justified by user value.

## First workspace

1011. Start a new workspace from an account that belongs to none.
1012. Check that a new workspace creator can reach its first editable resource.
1013. Allow a first-time owner to skip sample data without losing setup access.
1014. Preserve the workspace name when the onboarding step returns from a connector.
1015. Show the next required setup task after an optional colleague invitation is skipped.
1016. Separate the successful creation of a workspace from unsuccessful creation of its first project.
1017. Return a first-time owner to the unfinished setup step after signing back in.
1018. Provide a working empty-workspace path when starter templates are unavailable.
1019. End the setup journey on the workspace that was just created.

## Booking a service

1020. Carry the selected service into the appointment time picker.
1021. Keep appointment duration constant between slot selection and confirmation.
1022. Return a customer to alternative times when another customer claims the selected slot.
1023. Preserve the chosen practitioner when editing only the booking date.
1024. Let a customer review the cancellation terms before committing to an appointment.
1025. Identify bookings awaiting provider acceptance separately from confirmed appointments.
1026. Keep appointment timezone visible on the final review step.
1027. Open the booked appointment from its confirmation receipt.
1028. Reconcile a rescheduled booking to a single active reservation.

## Checkout journey

1029. Carry the exact chosen product variant from the product page into checkout.
1030. Provide a supported guest buyer with a full path to an order receipt.
1031. Keep a completed shipping selection after editing a contact email.
1032. Return the buyer to the correct order after external payment authentication.
1033. Show a recoverable path for a payment method declined before authorization.
1034. Keep a matching confirmation for an order that succeeded during a connection interruption.
1035. Present the order total again when an address edit changes mandatory charges.
1036. Make cart edits reachable from the final review without losing accepted delivery details.
1037. End an abandoned payment attempt without converting its pending cart to a paid order.

## Team invitation journey

1038. Start an acceptance journey from an invitation received while signed out.
1039. Preserve invitation context across creation of an eligible account.
1040. Land an invited contractor inside the intended organization after acceptance.
1041. Keep a signed-in user from silently accepting a recipient-bound invitation for a different address.
1042. Show a new request path after an invitation expires.
1043. Return an invitee who declines to a page they are allowed to access.
1044. Remove a successfully accepted invite from the outstanding invitation list.
1045. Show the inviter that an accepted member has actually joined.
1046. Verify an invited read-only member's first task uses a permitted destination.

## Canceling a subscription

1047. Let the account owner find the cancellation flow from subscription details.
1048. Show the exact subscription being canceled before the final confirmation.
1049. Keep the user on the existing plan when they leave the cancellation flow early.
1050. Preserve access through the paid-through date under an end-of-period cancellation policy.
1051. Give the owner a usable confirmation of the scheduled cancellation.
1052. Test reactivation before the scheduled termination time.
1053. Offer export of entitled data before a cancellation makes that export unavailable.
1054. Show the final invoice route after cancellation if billing history remains accessible.
1055. Keep canceling one workspace from ending a separate workspace's subscription.

## Account recovery journey

1056. Start recovery from the same identifier accepted by the login surface.
1057. Give a person holding a valid recovery link a route to set new credentials.
1058. Terminate an expired recovery attempt at a fresh request action.
1059. Leave the intended destination available after the recovered account signs in.
1060. Handle recovery started on a phone and completed on a desktop.
1061. Separate recovery of account access from recovery of a missing second factor.
1062. Return a completed recovery flow to the correct identity when two profiles share a device.
1063. Offer a documented support route when self-service recovery prerequisites are unavailable.
1064. Confirm the person can complete their original account task after recovery.

## Approval workflow

1065. Keep the submitted record visible to the requester while awaiting approval.
1066. Route a submission requiring two approvers to both required decision stages.
1067. Show which step requires the requester's correction after rejection.
1068. Create a traceable new decision state when a corrected submission is resubmitted.
1069. Prevent an already withdrawn request from remaining actionable in an approver queue.
1070. Move an approved request to its promised fulfillment step.
1071. Let an approver return from supporting evidence to the same decision item.
1072. Preserve approval history when the assigned reviewer changes.
1073. Give the requester an observable outcome when the last required approver acts.

## Service support journey

1074. Carry the failing order identifier into a support request originating from that order.
1075. Provide an alternative contact path when live chat is outside service hours.
1076. Retain an unsent support message when the user opens a help article.
1077. Show the ticket reference immediately after the support request is accepted.
1078. Open the user's newly created ticket from their support history.
1079. Distinguish replying to a still-open ticket from filing a new request.
1080. Make attachments available to the support agent only after upload completion.
1081. Allow the requester to recognize an official reply in the conversation timeline.
1082. Document the route for reopening a resolved ticket when the issue persists.

## Export and handoff

1083. Start the export path with the filters the user actually intends to deliver.
1084. Preview the included date range before a report is generated.
1085. Provide a route from a queued report to the export history.
1086. Keep the same report accessible when the requester changes unrelated page settings.
1087. Identify whether a newly requested export supersedes or coexists with an older one.
1088. Give the recipient a supported way to retrieve a delivered file after leaving the notification.
1089. Detect an expired download link before presenting the export as retrievable.
1090. Recreate the same export scope when the user regenerates an expired report.
1091. End the handoff with a file the intended recipient can open in the target application.

## Portfolio enquiry

1092. Open a relevant case from a service description using its real project category.
1093. Let a prospective client distinguish individual contributions from team work.
1094. Connect measurable project results to the case that achieved them.
1095. Provide a contact route within reach of the final case-study section.
1096. Carry the selected service into a prefilled enquiry when offered.
1097. Let a client review a confidential enquiry before it is sent.
1098. Provide an alternative when a required attachment exceeds the enquiry limit.
1099. Display a successful enquiry receipt only after the submission is accepted.
1100. Put the next expected client action in the enquiry completion step.
