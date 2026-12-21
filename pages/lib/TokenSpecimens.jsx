import { groupsOf, sourceOf, specimenKind, tokensInGroup } from "../lib/tokens.mjs";
import { contrastFailures } from "../lib/contrast.mjs";

function formatRatio(ratio, threshold) {
  const rounded = ratio.toFixed(2);
  if (Number(rounded) >= threshold && ratio < threshold) return ratio.toFixed(3);
  return rounded;
}

function SourceNote({ category, layer }) {
  const source = sourceOf(category, layer);
  if (!source.path) return null;
  return (
    <p className="jc-source">
      Read from <code>{source.path}</code>
      {source.description ? `. ${source.description}` : null}
    </p>
  );
}

/** Shared `--group-*-` prefix for a specimen group, when every token name completes it. */
function groupAliasPattern(groupId, tokens) {
  if (!tokens.length) return null;
  const prefix = `--${groupId.replaceAll(".", "-")}-`;
  const fits = tokens.every((token) => token.cssVar === `${prefix}${token.name}`);
  return fits ? `${prefix}*` : null;
}

function TokenGrid({ tokens, live, hideCssVar }) {
  const gridClass = tokens[0]?.type === "color" ? "jc-color-grid" : "jc-specimen-grid";
  return (
    <div className={gridClass}>
      {tokens.map((token) =>
        token.type === "color" ? (
          <ColorCard key={token.path} token={token} live={live} hideCssVar={hideCssVar} />
        ) : (
          <Specimen key={token.path} token={token} hideCssVar={hideCssVar} />
        ),
      )}
    </div>
  );
}

function letterSpacingCssVar(token) {
  const raw = token.raw?.letterSpacing;
  if (typeof raw !== "string") return null;
  const match = raw.match(/^\{([^}]+)\}$/);
  return match ? `--${match[1].trim().replaceAll(".", "-")}` : null;
}

function Meta({ token, extra, hideCssVar = false }) {
  const tracking = token.type === "typography" ? letterSpacingCssVar(token) : null;
  return (
    <div className="jc-meta">
      <strong>{token.name}</strong>
      {hideCssVar ? null : <code>{token.cssVar}</code>}
      <span>{token.cssValue}</span>
      {tracking ? <code>{tracking}</code> : null}
      {extra}
    </div>
  );
}

function Swatch({ color, alpha }) {
  return (
    <div className={alpha != null ? "jc-swatch jc-swatch-alpha" : "jc-swatch"}>
      <div className="jc-swatch-fill" style={{ background: color }} />
    </div>
  );
}

function ColorCard({ token, live = false, hideCssVar = false }) {
  return (
    <article className="jc-color-card">
      <div className="jc-swatches">
        <Swatch
          color={live ? `var(${token.cssVar})` : (token.paint ?? `var(${token.cssVar})`)}
          alpha={token.alphaResolved}
        />
      </div>
      <Meta token={token} hideCssVar={hideCssVar} />
    </article>
  );
}

function Specimen({ token, hideCssVar = false }) {
  const kind = specimenKind(token);
  const style = {};
  if (token.cssVar) {
    if (kind === "family") style.fontFamily = `var(${token.cssVar})`;
    if (kind === "size") style.fontSize = `var(${token.cssVar})`;
    if (kind === "weight") style.fontWeight = `var(${token.cssVar})`;
    if (kind === "line-height") style.lineHeight = `var(${token.cssVar})`;
    if (kind === "letter-spacing") style.letterSpacing = `var(${token.cssVar})`;
    if (kind === "typography") {
      style.font = `var(${token.cssVar})`;
      const tracking = letterSpacingCssVar(token);
      if (tracking) style.letterSpacing = `var(${tracking})`;
    }
    if (kind === "border") style.border = `var(${token.cssVar})`;
    if (kind === "spacing") style.width = `var(${token.cssVar})`;
    if (kind === "radius") style.borderRadius = `var(${token.cssVar})`;
    if (kind === "shadow") style.boxShadow = `var(${token.cssVar})`;
    if (kind === "blur") style.backdropFilter = `blur(var(${token.cssVar}))`;
    if (kind === "opacity") style.opacity = `var(${token.cssVar})`;
    if (kind === "duration" || kind === "easing" || kind === "delay") {
      style.animationDuration = kind === "delay" ? "var(--motion-speed-slow)" : `var(${token.cssVar})`;
      style.animationTimingFunction = kind === "easing" ? `var(${token.cssVar})` : "var(--motion-easing-out)";
      style.animationDelay = kind === "delay" ? `var(${token.cssVar})` : "0s";
    }
  }

  let preview = null;
  if (kind === "family" || kind === "weight" || kind === "letter-spacing") {
    preview = (
      <p className={`jc-type-sample jc-type-${kind}`} style={style}>
        JC's brand
      </p>
    );
  } else if (kind === "typography") {
    preview = (
      <p className="jc-type-sample jc-type-size" style={style}>
        JC's brand
      </p>
    );
  } else if (kind === "border") {
    preview = <div className="jc-radius" style={style} />;
  } else if (kind === "size") {
    preview = (
      <p className="jc-type-sample jc-type-size" style={style}>
        Aa
      </p>
    );
  } else if (kind === "line-height") {
    preview = (
      <p className="jc-type-sample jc-type-leading" style={style}>
        First line of the block.
        <br />
        Second line, to show line height.
      </p>
    );
  } else if (kind === "spacing") {
    preview = (
      <div className="jc-bar-track">
        <div className="jc-bar" style={style} />
      </div>
    );
  } else if (kind === "radius") {
    preview = <div className="jc-radius" style={style} />;
  } else if (kind === "shadow") {
    preview = <div className="jc-shadow" style={style} />;
  } else if (kind === "blur") {
    preview = (
      <div className="jc-blur">
        <div className="jc-blur-art" />
        <div className="jc-blur-pane" style={style} />
      </div>
    );
  } else if (kind === "opacity") {
    preview = (
      <div className="jc-opacity">
        <div className="jc-opacity-chip" style={style} />
      </div>
    );
  } else if (kind === "duration" || kind === "easing" || kind === "delay") {
    preview = (
      <div className="jc-motion">
        <div className="jc-motion-dot" style={style} />
      </div>
    );
  }

  return (
    <article className="jc-specimen">
      {preview}
      <Meta token={token} hideCssVar={hideCssVar} />
    </article>
  );
}

function groupHeadingId(groupId) {
  return `token-${groupId.replaceAll(".", "-")}`;
}

export function TokenSpecimens({ category, layer }) {
  const groups = groupsOf(category, layer);
  const abbreviate = layer === "semantic";
  const live = layer === "semantic";
  return (
    <section className="jc-foundation">
      <SourceNote category={category} layer={layer} />
      {groups.length === 0 ? (
        <p className="jc-empty">This file defines no tokens. The description above is from the JSON.</p>
      ) : (
        groups.map((group) => {
          const aliasPattern = abbreviate ? groupAliasPattern(group.id, tokensInGroup(group)) : null;
          const hideCssVar = Boolean(aliasPattern);
          return (
            <div key={group.id} className="jc-group">
              <h3 id={groupHeadingId(group.id)}>{group.label}</h3>
              {aliasPattern ? <code className="jc-group-alias">{aliasPattern}</code> : null}
              {group.tokens.length > 0 ? (
                <TokenGrid tokens={group.tokens} live={live} hideCssVar={hideCssVar} />
              ) : null}
              {group.subgroups.map((subgroup) => {
                const subId = `${group.id}.${subgroup.id}`;
                const subAlias = abbreviate ? groupAliasPattern(subId, subgroup.tokens) : null;
                const subHide = Boolean(subAlias) || hideCssVar;
                return (
                  <div key={subgroup.id} className="jc-subgroup">
                    <h4 id={groupHeadingId(subId)}>{subgroup.label}</h4>
                    {subAlias ? <code className="jc-group-alias">{subAlias}</code> : null}
                    <TokenGrid tokens={subgroup.tokens} live={live} hideCssVar={subHide} />
                  </div>
                );
              })}
            </div>
          );
        })
      )}
    </section>
  );
}

export function ContrastReport() {
  const failures = contrastFailures();
  return (
    <section className="jc-foundation">
      <p className="jc-source">
        Computed with WCAG 2 relative luminance on the hex each alias resolves to. Text on background or
        surface: 4.5:1. Icon and border on the page background: 3:1. Inverse pairs are only checked against an
        inverse background. The overlay is excluded because it carries alpha. This list does not change the tokens.
      </p>
      <div className="jc-table-wrap">
        <table className="jc-table">
          <thead>
            <tr>
              <th>Theme</th>
              <th>Role</th>
              <th>Foreground</th>
              <th>Background</th>
              <th>Ratio</th>
              <th>Threshold</th>
            </tr>
          </thead>
          <tbody>
            {failures.map((pair) => (
              <tr key={`${pair.theme}-${pair.foreground}-${pair.background}`}>
                <td>{pair.theme === "light" ? "light" : "dark"}</td>
                <td>{pair.roleLabel}</td>
                <td>
                  <code>{pair.foreground}</code>
                  <span className="jc-resolved">{pair.foregroundValue}</span>
                </td>
                <td>
                  <code>{pair.background}</code>
                  <span className="jc-resolved">{pair.backgroundValue}</span>
                </td>
                <td>{formatRatio(pair.ratio, pair.threshold)}</td>
                <td>{pair.threshold.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ContrastCanvas() {
  const colors = groupsOf("color", "semantic").flatMap((group) => tokensInGroup(group));
  const texts = colors.filter((token) => token.path.startsWith("color.text."));
  const backgrounds = colors.filter(
    (token) => token.path.startsWith("color.bg.") && token.alpha == null,
  );
  return (
    <div className="jc-contrast-canvas">
      <p className="jc-source">
        Each block's text uses the text token on the background token, so the Accessibility panel measures the real
        pair. The fixed block below is the primitive green on white: the light-theme action text on the page
        background resolves to that pair (too weak for body copy — prefer strong text on an accent surface).
      </p>
      {backgrounds.map((background) => (
        <section key={background.path} className="jc-contrast-section">
          <h3>
            {background.cssVar}
          </h3>
          <div className="jc-contrast-row">
            {texts.map((text) => (
              <p
                key={`${background.path}-${text.path}`}
                className="jc-contrast-sample"
                style={{ background: `var(${background.cssVar})`, color: `var(${text.cssVar})` }}
              >
                {text.cssVar} on {background.cssVar}. This is how JC's brand reads.
              </p>
            ))}
          </div>
        </section>
      ))}
      <p className="jc-contrast-sample jc-contrast-known" style={{ background: "var(--color-white)", color: "var(--color-green-500)" }}>
        var(--color-green-500) on var(--color-white). Light-theme green on the light page background.
      </p>
    </div>
  );
}
