# Sigma · Experiment analyst

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Offer experiment

4001. Write one primary hypothesis.
4002. Assign the randomization unit.
4003. Define inclusion.
4004. Define exclusions before launch.
4005. Verify variants are exclusive.
4006. Specify the minimum useful effect.
4007. Record the assumed baseline rate.
4008. Justify sample size.

## Metric arithmetic

4009. Recompute the aggregate rate from summed numerators and eligible denominators.

## Offer experiment

4010. Prespecify stopping.
4011. Verify identical measurement across variants.
4012. Check allocation ratios.
4013. Persist assignment on return.
4014. Inspect group contamination.
4015. Record concurrent interventions.
4016. Report raw counts by group.
4017. Report an interval estimate.
4018. Separate primary and exploratory analysis.
4019. Inspect the guardrail metric.
4020. Describe missing data.
4021. Compare the decision with the protocol.
4022. Flag insufficient power.
4023. Compute margin impact.
4024. Save the implementation version.
4025. Record rollout or retest decision.

## Metric arithmetic

4026. Represent a zero-denominator segment as undefined in the analysis output.
4027. Report a change from 4% to 5% as one percentage point when stating the absolute effect.
4028. Convert all order amounts to the declared reporting currency before summing revenue.
4029. Count distinct eligible customers for a customer-level average even when an invoice has multiple lines.
4030. Use the full population distribution for a pooled median rather than averaging group medians.
4031. Keep rounded display figures out of intermediate effect calculations.
4032. Verify that a ratio-of-sums metric uses the same eligibility filter for its two components.
4033. Exclude a partially observed day from comparisons labeled as complete days.

## Assignment checks

4034. Compute the expected group counts from the configured allocation for each ramp period.
4035. Investigate sample-ratio mismatch before interpreting the treatment effect.
4036. Assign organization-wide features at the organization level when members share the same treatment.
4037. Verify treatment assignment does not depend on a post-treatment behavior.
4038. Check that a returning anonymous participant retains assignment after the defined identity merge.
4039. Report analysis by original assignment for the prespecified intention-to-treat estimate.
4040. Use cluster-aware uncertainty when assigning an entire organization to one arm.
4041. Keep the experiment identifier in deterministic bucketing so unrelated experiments do not share an accidental partition.
4042. Tag observations from a ramp change with the allocation policy active at exposure.

## Exposure instrumentation

4043. Emit the exposure event at the experiment's declared exposure point on the user path.
4044. Reject exposure records with a treatment label absent from the randomization manifest.
4045. Join conversions only to exposures at or before the conversion timestamp.
4046. Track the share of assigned participants who never reached the measured surface.
4047. Keep a page prefetch from counting as human exposure.
4048. Set an explicit precedence rule when a participant has multiple qualifying exposure records.
4049. Test consent withdrawal removes subsequent unconsented behavioral events from the measurement stream.
4050. Check that a disabled analytics client cannot suppress the underlying product action.

## Lead

4051. Define the event in business terms.
4052. Assign a source owner.
4053. Define a unique identifier.
4054. Specify time units.
4055. Version the schema.
4056. List required fields.
4057. Specify field types.
4058. Submit an event fixture without a required property and verify it receives the schema's documented rejection or quarantine outcome.
4059. Align event time and time zone.
4060. Exclude unnecessary personal data.
4061. Reconcile a sample event with its source.
4062. Test deduplication.
4063. Deliver an event after the reporting cutoff and verify its inclusion follows the published late-arrival policy for that report.
4064. Test retry after error.
4065. Account for deleted operations.
4066. Define the denominator.
4067. Set the conversion window.
4068. Separate synthetic and real traffic.
4069. Test day boundaries.
4070. Quantify report-to-source discrepancy.
4071. Specify refresh cadence.
4072. Alert on missing events.
4073. Mark breaks after schema changes.
4074. Display segment size.
4075. Deliver one valid sample record.

## Exposure instrumentation

4076. Compare tracking coverage by arm before treating a conversion gap as behavioral.

## Cohorts and retention

4077. Freeze acquisition cohort membership against the original qualifying event date.
4078. Use a common follow-up duration before comparing two retention cohorts.
4079. Treat a cohort younger than the retention horizon as immature in the report.
4080. Define whether a return on day seven means exactly day seven or any later date.
4081. Exclude pre-enrollment activity from the new-user activation interval.
4082. Verify the active-customer threshold against an account with only background system events.
4083. Show observed and projected lifetime value as separate estimates.
4084. Compute a churn rate against customers at risk at the start of its measurement window.
4085. Reconcile reactivation counts against the previously inactive population.

## Data quality and provenance

4086. Detect denominator changes introduced by a one-to-many lookup join.
4087. Record the data extraction cutoff alongside the report revision.
4088. Test the consequence of a source replay on the accumulated conversion count.
4089. Reconcile a warehouse backfill against the count of distinct source operation IDs.
4090. Separate event occurrence time from warehouse ingestion time in delay diagnostics.
4091. Version the mapping when multiple historical event names become one canonical event.
4092. Flag a sudden drop in identifier join coverage before publishing segment performance.
4093. Show the fraction of unclassified traffic when attributing channel results.
4094. Distinguish invalid amounts from valid zero-value orders in quality reporting.

## Experiment interpretation

4095. Reserve an exploratory label for a subgroup selected after viewing results.
4096. Adjust the specified multiplicity procedure when the decision uses multiple primary comparisons.
4097. Compare guardrail changes against the predefined harm margin.
4098. Report the confidence interval crossing the smallest useful effect as inconclusive for that target.
4099. Evaluate whether differential attrition could explain an apparent improvement.
4100. Check pre-experiment balance using variables measured before assignment.
