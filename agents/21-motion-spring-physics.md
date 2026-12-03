# 21 · Spring physics and curves

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

2001. Reject default ease and linear for time-based UI transitions.
2002. Record stiffness, damping and mass for physics-driven motion.
2003. Verify the damping ratio matches the underdamped or critical design.
2004. Seed a gesture spring with release velocity in matching units.
2005. Retarget from the current rendered value.
2006. Use cubic-bezier(0.16, 1, 0.3, 1) for a Bézier entrance.
2007. Use cubic-bezier(0.7, 0, 0.84, 0) for a Bézier exit.
2008. Check overshoot fits the available geometry.
2009. Check final convergence with a recorded threshold.
2010. Check trajectory at 60 Hz and 120 Hz.

## Spring parameter validation

2011. Require a positive finite mass before evaluating a spring step.
2012. Reject a negative physical damping coefficient in a spring preset.
2013. Require positive restoring stiffness for a preset intended to converge.
2014. Classify a spring as underdamped when damping is below twice the square root of mass times stiffness.
2015. For an intended critical spring, compare damping with twice the square root of mass times stiffness within the declared numeric tolerance.
2016. Keep solver timestamps and velocity units consistent when the clock reports milliseconds.
2017. Record the coordinate unit of the spring's displacement tolerance.
2018. Make the rest-speed threshold use distance per unit time.
2019. Ensure a preset with invalid numerical inputs resolves to a documented finite fallback.

## Initial conditions

2020. Start an unpressed control at its actually displayed scale.
2021. Give a programmatic entrance zero initial velocity when no predecessor motion exists.
2022. Sample a running spring's velocity before changing its target.
2023. Preserve the sign of a leftward release in horizontal widget coordinates.
2024. Exclude orthogonal drag velocity from a constrained one-axis spring.
2025. Convert a rotation gesture's angular velocity into the solver's declared unit.
2026. Derive release velocity from timestamped pointer positions when hardware supplies no velocity value.
2027. Handle identical pointer timestamps without producing infinite speed.
2028. Discard a stale drag sample according to the declared estimator window.

## Analytical fixtures

2029. For a damped spring at rest on its target, assert zero displacement on subsequent ticks.
2030. For a zero-velocity critical response, assert the displacement does not cross the fixed target.
2031. For an underdamped unit step, verify the first overshoot occurs after the first target crossing.
2032. Compare an unforced solver sample against the analytical response at a known time.
2033. Check that a zero initial displacement with nonzero velocity produces motion.
2034. Verify the restoring acceleration points toward the target when velocity is zero.
2035. Verify damping acceleration opposes the sign of instantaneous velocity.
2036. For a free damped oscillator, check that successive same-direction peak magnitudes decay.
2037. Compare the first peak time with the preset's documented response tolerance.

## Retargeting

2038. Change an open spring's target at one-quarter travel without introducing a position jump.
2039. Reverse a moving spring and retain its instantaneous velocity at the reversal frame.
2040. Retarget a settling panel within its rest band without reusing a stale completion callback.
2041. When several targets arrive in one frame, use the product's latest committed target.
2042. Keep target substitution from reapplying the original entrance displacement.
2043. Transfer a running solver's current value into its replacement animation owner.
2044. Prevent an old spring tick from writing after another spring takes ownership.
2045. Abort the obsolete completion when a closing object is reopened.
2046. Preserve continuity when switching snap targets while a previous snap is in flight.

## Frame integration

2047. Advance a spring by elapsed time instead of a fixed amount per rendered frame.
2048. Bound an unusually long integration step according to the solver's stability policy.
2049. Substep stiff numerical springs when the documented maximum integration interval is exceeded.
2050. Handle a repeated clock timestamp without evolving displacement.
2051. Keep numerical integration from running backward after a clock discontinuity.
2052. Compare displacement at matching elapsed times under regular and uneven frame schedules.
2053. Avoid applying twice the elapsed time after a dropped presentation frame.
2054. Verify a resumed spring follows the declared catch-up or pause policy after tab suspension.
2055. Record the largest frame gap used in an irregular-timestep stress fixture.

## Settling contracts

2056. Require both displacement and speed inside their declared tolerances before declaring rest.
2057. Snap exactly to the target once an accepted rest condition fires.
2058. Stop scheduling spring frames after confirmed rest.
2059. Emit the completion event only once for a settled spring.
2060. Keep a rapidly passing object active when momentarily inside the distance tolerance.
2061. Keep a stationary object active when still outside the displacement tolerance.
2062. Record the first sustained settling time against the component's motion budget.
2063. Verify a target equal to the initial rest value completes without visible movement.
2064. Preserve the exact chosen snap point after the simulation stops.

## Bounds and mapping

2065. Limit spring-driven opacity to the valid opacity range.
2066. Keep rendered scale strictly positive at the largest supported release speed.
2067. Prevent overshoot from exposing the unpainted edge of a cropped panel.
2068. Cap an intentional overshoot at the component's approved visual clearance.
2069. Keep a press-scale pivot fixed on its approved transform origin.
2070. Convert a viewport-space release to parent-local coordinates before springing a transformed child.
2071. Recompute the target snap distance when the container resizes during travel.
2072. Preserve the chosen percentage destination after a responsive width change.
2073. Keep spring output finite for a near-zero but valid travel distance.

## Gesture handoff

2074. Use the last rendered drag position as the first spring position on release.
2075. Apply the velocity left after rubber-band mapping rather than raw pointer speed to the released displayed value.
2076. When a drag is canceled, settle toward its documented cancellation destination.
2077. Apply the platform's supported coalesced pointer samples in timestamp order when estimating release speed.
2078. Keep a paused touch from inheriting the last high-speed sample of an earlier flick.
2079. Ensure a second pointer cannot silently replace the first pointer's release velocity.
2080. Map an inward and outward boundary release to their corresponding velocity signs.
2081. Remove a stopped spring's old momentum before starting an unrelated gesture.
2082. Resume direct tracking at the currently drawn position when a user catches a spring in flight.

## Time-based curves

2083. For a declared entrance Bezier token, verify its serialized coordinates are 0.16, 1, 0.3, 1.
2084. For a declared exit Bezier token, verify its serialized coordinates are 0.7, 0, 0.84, 0.
2085. Validate a custom CSS Bezier's time-axis control coordinates lie in the supported interval.
2086. Keep the sampled entrance position at its authored starting value at time zero.
2087. Keep the sampled exit endpoint at its authored destination at the full duration.
2088. Reject an omitted timing function that silently computes to default ease on an applicable UI transition.
2089. Verify the declared entrance curve makes more progress in its first half than its second half.
2090. Verify the declared exit curve makes more progress in its second half than its first half.
2091. Prevent a spring-driven transform from simultaneously inheriting an independent CSS transition on that transform.

## Comparative tuning

2092. At fixed mass and stiffness, confirm raising damping toward critical reduces unit-step overshoot.
2093. At fixed damping ratio and mass, confirm raising stiffness shortens the response timescale.
2094. At fixed stiffness and damping ratio, confirm increasing mass lengthens the response timescale.
2095. Verify mirrored input position and velocity produce mirrored trajectories for a symmetric preset.
2096. With identical initial conditions, check two solver instances produce the same sampled trace.
2097. Compare displacement normalized by travel when one preset is reused at two distances.
2098. Record the largest target error before and after an approved tuning change.
2099. Check a step response to a translated target matches the translated original trajectory.
2100. Verify a reduced-motion branch reaches the same semantic state without requiring a spring completion tick.
