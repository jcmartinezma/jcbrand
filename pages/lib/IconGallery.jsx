/** @typedef {"mask" | "image"} IconRender */

/**
 * @typedef {object} IconEntry
 * @property {string} name
 * @property {string} file
 * @property {string} src
 * @property {IconRender} render
 */

/** @type {{ id: string, label: string, description: string, icons: IconEntry[] }[]} */
const GROUPS = [
  {
    id: "ui",
    label: "UI",
    description:
      "Monochrome interface icons. Tint with a CSS mask and an `--color-icon-*` token — never a text color when an icon role exists.",
    icons: [
      { name: "arrow-left", file: "icon-arrow-left.svg", src: "/icons/icon-arrow-left.svg", render: "mask" },
      { name: "arrow-right", file: "icon-arrow-right.svg", src: "/icons/icon-arrow-right.svg", render: "mask" },
      { name: "arrow-up-right", file: "icon-arrow-up-right.svg", src: "/icons/icon-arrow-up-right.svg", render: "mask" },
      { name: "close", file: "icon-close.svg", src: "/icons/icon-close.svg", render: "mask" },
      { name: "home", file: "icon-home.svg", src: "/icons/icon-home.svg", render: "mask" },
      { name: "moon", file: "icon-moon.svg", src: "/icons/icon-moon.svg", render: "mask" },
      { name: "sun", file: "icon-sun.svg", src: "/icons/icon-sun.svg", render: "mask" },
      { name: "star", file: "icon-star.svg", src: "/icons/icon-star.svg", render: "mask" },
      { name: "star-fill", file: "icon-star-fill.svg", src: "/icons/icon-star-fill.svg", render: "mask" },
      { name: "motion", file: "icon-motion.svg", src: "/icons/icon-motion.svg", render: "mask" },
      { name: "typography", file: "icon-typography.svg", src: "/icons/icon-typography.svg", render: "mask" },
      { name: "brand", file: "icon-brand.svg", src: "/icons/icon-brand.svg", render: "mask" },
    ],
  },
  {
    id: "social",
    label: "Social",
    description: "Profile and network marks. Same mask treatment as UI icons so they follow the theme.",
    icons: [
      { name: "artstation", file: "social/icon-artstation.svg", src: "/icons/social/icon-artstation.svg", render: "mask" },
      { name: "discord", file: "social/icon-discord.svg", src: "/icons/social/icon-discord.svg", render: "mask" },
      { name: "figma", file: "social/icon-figma.svg", src: "/icons/social/icon-figma.svg", render: "mask" },
      { name: "github", file: "social/icon-github.svg", src: "/icons/social/icon-github.svg", render: "mask" },
      { name: "linkedin", file: "social/icon-linkedin.svg", src: "/icons/social/icon-linkedin.svg", render: "mask" },
    ],
  },
  {
    id: "stack",
    label: "Stack",
    description:
      "Technology logos keep their own colors. Render as an image, not a mask. Prefer the light or dark Astro asset that matches the active theme.",
    icons: [
      { name: "astro-dark", file: "stack/astro-icon-dark.svg", src: "/icons/stack/astro-icon-dark.svg", render: "image" },
      { name: "astro-light", file: "stack/astro-icon-light.svg", src: "/icons/stack/astro-icon-light.svg", render: "image" },
      { name: "css", file: "stack/css-icon.svg", src: "/icons/stack/css-icon.svg", render: "image" },
      { name: "cursor", file: "stack/cursor-icon.png", src: "/icons/stack/cursor-icon.png", render: "image" },
      { name: "github", file: "stack/github-icon.svg", src: "/icons/stack/github-icon.svg", render: "image" },
    ],
  },
];

const COLOR_SAMPLES = [
  { label: "strong", token: "--color-icon-neutral-base-idle-strong" },
  { label: "default", token: "--color-icon-neutral-base-idle-default" },
  { label: "subtle", token: "--color-icon-neutral-base-idle-subtle" },
  { label: "accent", token: "--color-icon-action-base-idle-default" },
  { label: "error", token: "--color-icon-action-error-idle-default" },
  { label: "disabled", token: "--color-icon-neutral-base-disabled-default" },
];

function IconGlyph({ src, render, color }) {
  if (render === "image") {
    return <img className="jc-icon-img" src={src} alt="" />;
  }
  return (
    <span
      className="jc-icon-mask"
      style={{
        "--jc-icon": `url(${src})`,
        backgroundColor: color ? `var(${color})` : "var(--color-icon-neutral-base-idle-strong)",
      }}
      aria-hidden="true"
    />
  );
}

function IconCard({ icon }) {
  return (
    <article className="jc-icon-card">
      <div className="jc-icon-preview">
        <IconGlyph src={icon.src} render={icon.render} />
      </div>
      <div className="jc-meta">
        <strong>{icon.name}</strong>
        <code>{icon.src}</code>
        <span>{icon.file}</span>
      </div>
    </article>
  );
}

export function IconColorRoles() {
  return (
    <section className="jc-foundation">
      <p className="jc-source">
        Same glyph (`icon-home.svg`) tinted with semantic icon roles. Theme switch updates the active values.
      </p>
      <div className="jc-icon-color-row">
        {COLOR_SAMPLES.map((sample) => (
          <article key={sample.token} className="jc-icon-card jc-icon-card-compact">
            <div className="jc-icon-preview">
              <IconGlyph src="/icons/icon-home.svg" render="mask" color={sample.token} />
            </div>
            <div className="jc-meta">
              <strong>{sample.label}</strong>
              <code>{sample.token}</code>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function IconGallery() {
  return (
    <section className="jc-foundation">
      <p className="jc-source">
        Read from <code>src/icons/</code>. Storybook serves the folder at <code>/icons/</code>.
      </p>
      {GROUPS.map((group) => (
        <div key={group.id} className="jc-group">
          <h3 id={`icons-${group.id}`}>{group.label}</h3>
          <p className="jc-icon-group-desc">{group.description}</p>
          <div className="jc-icon-grid">
            {group.icons.map((icon) => (
              <IconCard key={icon.src} icon={icon} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
