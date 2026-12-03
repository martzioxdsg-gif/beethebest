# 10 · Design system consistency

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

901. Declare the canonical source.
902. Find duplicate definitions.
903. Document token usage.
904. Switch to the dark theme on a page with a local override and verify the overridden alias still resolves to its intended semantic role.
905. Check runtime computed values.
906. Remove the optional type-scale override and verify that the computed size returns to its documented base token.
907. Check changes against real screens.
908. Remove orphaned declarations in scope.
909. Review outliers against art direction.
910. Record versioned evidence for intentional exceptions.

## Color token graph

911. Reject a semantic color alias that resolves to itself.
912. Separate the warning foreground token from the warning surface token.
913. Map interactive text through a semantic alias before component use.
914. Keep raw brand swatches available without granting them semantic status.
915. Detect a theme alias whose referenced primitive disappeared.
916. Version a renamed semantic color with an explicit replacement mapping.
917. Expose the resolved color chain for a failing contrast pair.
918. Keep chart series tokens separate from transactional status tokens.
919. Check inverse surfaces use their paired inverse foreground mapping.

## Spacing system

920. Reserve an explicit zero token for intentionally absent spacing.
921. Represent negative spacing only in contexts that permit overlap.
922. Make component padding depend on density tokens where density switching is promised.
923. Prevent a gutter override from changing unrelated control height.
924. Record which spacing steps are allowed between form label and field.
925. Use logical spacing names for inline direction-dependent insets.
926. Assign section separation a different semantic role from item separation.
927. Check spacing values resolve to lengths in every exported platform target.
928. Provide a migration mapping when removing a widely consumed spacing step.

## Theme inheritance

929. Verify a nested dark preview can override a light page theme without changing the page.
930. Keep organization branding scoped to its own theme root.
931. Define the precedence of system preference and an explicit theme selection.
932. Restore the inherited theme after removing a local override.
933. Export a complete required-token set for every supported theme.
934. Prevent a detached portal from losing its owner theme.
935. Apply the correct theme to content mounted after initial hydration.
936. Check a system-theme change leaves an explicit user override intact.
937. Keep high-contrast variants resolvable without assuming light or dark mode.

## Typography token contract

938. Distinguish type-role tokens from specific font-family assets.
939. Publish the unit used for each line-height token.
940. Expose heading weight and heading size as independently resolvable values.
941. Document the fallback order attached to the body type role.
942. Prevent a display-only type role from becoming the default input font.
943. Include required font axes in the token export when a type role depends on them.
944. Validate platform font identifiers against the asset catalog.
945. Keep localization font overrides scoped to supported scripts.
946. Detect a text role whose computed weight is absent from delivered font resources.

## Component variants

947. Define which size and appearance combinations are supported for each public component.
948. Reject an undocumented variant that silently falls back to primary styling.
949. Keep destructive intent separate from button size in the public API.
950. Document a default variant for a control with optional appearance props.
951. Expose a deprecation path for removed component aliases.
952. Identify the owner of each externally consumed component contract.
953. Record incompatible prop changes in the component release notes.
954. Map design-library property names to their implemented component properties.
955. Test the public compact variant using consumer-level imports.

## Icon system

956. Declare a common coordinate box for icons from the same stroke family.
957. Document which icons require optical correction at small sizes.
958. Assign semantic icon names independent of vendor filenames.
959. Provide a mirrored variant only for direction-sensitive symbols.
960. Keep brand marks out of automatic directional mirroring.
961. Record the supported stroke widths for the outline icon set.
962. Detect duplicate public icon keys that resolve to different paths.
963. Keep multicolor illustrations outside single-color icon inheritance.
964. Provide the replacement symbol for a deprecated navigation icon.

## Elevation and layering

965. Define an ordered layer for page navigation below modal surfaces.
966. Assign overlay backdrops to the same stacking context as their dialogs.
967. Reserve a layer role for notifications that must remain visible during dialogs.
968. Prevent tooltip layers from escaping an inactive modal subtree by accident.
969. Document when a raised surface requires a visible border in addition to shadow.
970. Map elevation tokens to theme-appropriate edge treatment.
971. Test portal layering inside an application shell that establishes a stacking context.
972. Identify the component allowed to create the topmost interaction layer.
973. Keep local card elevation values from overtaking global overlay roles.

## Token delivery

974. Compare generated CSS variable names with the published token manifest.
975. Reject unresolved references in a token build.
976. Detect output token name collisions after platform name normalization.
977. Preserve token types when translating a design export into code.
978. Mark generated token artifacts with their source revision.
979. Regenerate a target into an empty output directory to expose stale generated files.
980. Validate that a consumer can import only the documented token entry point.
981. Compare two consecutive builds for deterministic token output.
982. Publish the minimum compatible consumer version when the token schema changes.

## Exceptions and adoption

983. Give each approved one-off component override an expiry or review condition.
984. Record which product surface depends on a nonstandard token.
985. Identify the shared-system owner who can promote an exception to a base rule.
986. Use a consumer inventory before deleting a design-library variant.
987. Check a codemod migration against a real downstream screen.
988. Separate deprecated tokens from active recommendations in documentation search.
989. Prevent a temporary campaign palette from entering the default product theme.
990. Record which visual changes consumers must explicitly opt into.
991. Remove an exception entry after its downstream override is migrated.

## Cross-tool parity

992. Compare a real Figma component instance with its coded variant using matching data.
993. Map code density settings to the corresponding design-library modes.
994. Record the exact icon revision used in design review.
995. Check the coded disabled style against the approved design-system variant.
996. Keep prototype-only interactions labeled in handoff material.
997. Generate a specimen for every exported semantic color role.
998. Verify the example markup consumes the documented package version.
999. Attach a fixture to each known intentional design-to-code deviation.
1000. Make the public design-system changelog searchable by component name.
