import Image from "next/image";
import Link from "next/link";
import type { Service } from "../lib/services";

export function TemplateButton({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  const className = `cta-main w-inline-block${secondary ? " secondary" : ""}`;
  const content = (
    <>
      <span className="button-text-mask">
        <span className="button-text">{children}</span>
      </span>
      <span className="button-icon-wrap right">
        <span className="icon-button w-embed" aria-hidden="true">
          <svg viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 6H9.5M9.5 6L6 2.5M9.5 6L6 9.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="icon-button w-embed" aria-hidden="true">
          <svg viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 6H9.5M9.5 6L6 2.5M9.5 6L6 9.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      <span className="button-bg" />
    </>
  );

  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`headline-program-carousel template-reveal ${className}`}>
      <div className="heading-program-carousel">
        <div className="label-large">{eyebrow}</div>
        <h2 className="no-margins">{title}</h2>
      </div>
      {description ? (
        <p className="text-large max-w-[500px] tone-medium">{description}</p>
      ) : null}
    </div>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="cta-tertiary w-inline-block">
      <span>{children}</span>
      <span aria-hidden="true"> ↗</span>
    </Link>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="program-card-large w-inline-block template-reveal"
    >
      <div className="image-wrap-program-card-large">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="image-cover"
        />
      </div>
      <div className="content-program-card-large">
        <div className="text-wrap-program-card-large">
          <div>
            <h3 className="text-h5">{service.title}</h3>
            <p className="tone-medium">{service.cardDescription}</p>
          </div>
        </div>
        <span className="cta-tertiary w-inline-block">
          <span>Learn More</span>
          <span aria-hidden="true"> ↗</span>
        </span>
      </div>
    </Link>
  );
}

export function SiteCTA({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonHref = "/contact",
  secondaryLabel,
  secondaryHref = "/contact",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}) {
  return (
    <section className={`section hjmh-cta-section ${className}`}>
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="hjmh-cta-panel template-reveal">
          <div className="hjmh-cta-copy">
            {eyebrow ? (
              <div className="label-master light">
                <div className="label-small">{eyebrow}</div>
              </div>
            ) : null}
            <h2 className="text-h2">{title}</h2>
            <p className="text-large">{description}</p>
          </div>
          <div className="hjmh-cta-action button-wrap-cta">
            {secondaryLabel ? (
              <TemplateButton href={secondaryHref} secondary>
                {secondaryLabel}
              </TemplateButton>
            ) : null}
            <TemplateButton href={buttonHref}>{buttonLabel}</TemplateButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  illustration = "waves",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href: string }[];
  actions?: React.ReactNode;
  illustration?: "waves" | "scribble";
}) {
  return (
    <section className="section hero-about-section hjmh-page-hero">
      <div className="w-layout-blockcontainer main-container w-container">
        {breadcrumbs?.length ? (
          <nav className="hjmh-hero-crumbs label-small" aria-label="Breadcrumb">
            {breadcrumbs.map((item, index) => (
              <span key={item.href}>
                {index > 0 ? <span aria-hidden="true"> / </span> : null}
                <Link href={item.href}>{item.label}</Link>
              </span>
            ))}
          </nav>
        ) : null}
        <div className="headline-hero about template-reveal">
          {eyebrow ? (
            <div className="label-master">
              <div className="label-small">{eyebrow}</div>
            </div>
          ) : null}
          <h1 className="text-h1">{title}</h1>
          {description ? (
            <p className="text-large text-wrap-hero tone-medium">{description}</p>
          ) : null}
          {actions ? <div className="hjmh-page-hero-actions">{actions}</div> : null}
        </div>
      </div>
      <div className="hero-bg about" aria-hidden="true">
        <svg
          className="hjmh-hero-shape"
          viewBox="0 0 1440 557"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {illustration === "scribble" ? (
            <>
              <path
                d="M-40 340C-10 242 80 165 166 185C269 209 304 307 258 380C212 454 116 469 50 402C-14 336 17 264 90 243C157 222 232 251 293 291C369 341 421 384 491 381C554 378 603 319 586 260C569 199 504 192 463 233C420 277 433 347 483 389C526 425 588 433 628 392C666 353 678 293 712 250C762 186 843 176 914 206C985 236 1014 311 986 373C958 435 880 450 838 401C795 351 808 295 852 268C913 231 990 262 1055 299C1123 338 1182 415 1255 424C1335 435 1399 365 1465 294"
                stroke="#E3D3F5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="14"
              />
              <path
                d="M-32 354C5 253 91 177 176 197C270 219 315 309 270 385C227 457 126 478 58 412C-9 347 24 271 98 251C170 232 240 266 302 303C376 348 430 396 500 392C568 388 612 326 595 268C577 205 515 201 472 241C430 281 442 354 491 397C540 441 594 441 638 400C676 364 692 299 726 257C777 194 854 186 925 215C996 244 1024 319 997 381C970 443 892 459 850 410C808 361 819 304 865 278C925 243 1002 273 1068 311C1137 351 1196 428 1268 437C1348 447 1412 379 1474 309"
                stroke="#E3D3F5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".5"
                strokeWidth="5"
              />
            </>
          ) : (
            <>
              <path
                d="M-90 378C112 160 286 116 476 177C666 238 743 437 953 434C1163 431 1229 214 1530 138V0H-90V378Z"
                fill="#F4D58C"
                fillOpacity=".42"
              />
              <path
                d="M-60 453C191 295 362 271 536 324C710 377 832 516 1034 505C1236 494 1357 366 1500 307V557H-60V453Z"
                fill="#DCE5F0"
                fillOpacity=".78"
              />
            </>
          )}
        </svg>
      </div>
    </section>
  );
}
