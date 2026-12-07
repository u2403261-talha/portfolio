import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

/* ---------- Inline SVG UI marks ---------- */

export function LogoMark({ className = 'h-[1em] w-[1em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className = 'h-[1em] w-[1em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'h-[1em] w-[1em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function GlobeMark({ className = 'h-[1em] w-[1em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 2.75c2.6 2.3 4 5.8 4 9.25s-1.4 6.95-4 9.25c-2.6-2.3-4-5.8-4-9.25s1.4-6.95 4-9.25zM2.75 12h18.5" />
    </svg>
  );
}

export function MenuLinesIcon({ className = 'h-[1em] w-[1em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function CloseXIcon({ className = 'h-[1em] w-[1em]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  );
}

/* ---------- Eyebrow ---------- */

interface EyebrowProps {
  children: ReactNode;
  tone?: 'dark' | 'light';
  bordered?: boolean;
  dotAccent?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  tone = 'dark',
  bordered = false,
  dotAccent = false,
  className = '',
}: EyebrowProps) {
  const toneClass =
    tone === 'light' ? 'text-white/70' : 'text-[#111111]/70';
  const dotClass = dotAccent
    ? 'bg-[#b15f2c]'
    : tone === 'light'
      ? 'bg-white/60'
      : 'bg-[#111111]/50';

  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-medium ${toneClass} ${
        bordered
          ? 'rounded-full border border-[#e6e5e2] px-4 py-1.5'
          : ''
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
      />
      <span>{children}</span>
    </span>
  );
}

/* ---------- PillButton ---------- */

type PillVariant = 'dark' | 'light' | 'outline';

interface BasePillProps {
  variant?: PillVariant;
  withArrow?: boolean;
  arrow?: 'right' | 'up-right';
  children: ReactNode;
  className?: string;
}

type PillButtonAsButton = BasePillProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type PillButtonAsAnchor = BasePillProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type PillButtonAsLink = BasePillProps & {
  to: string;
  href?: undefined;
};

export type PillButtonProps = PillButtonAsButton | PillButtonAsAnchor | PillButtonAsLink;

export function PillButton(props: PillButtonProps) {
  const {
    variant = 'dark',
    withArrow = false,
    arrow = 'right',
    children,
    className = '',
  } = props;

  const variantStyles: Record<PillVariant, string> = {
    dark: 'bg-[#0a0a0a] text-white hover:bg-[#1a1a1a]',
    light: 'bg-[#f1f0ee] text-[#111111] hover:bg-[#e8e6e2]',
    outline:
      'border border-[#e6e5e2] bg-white/55 text-[#111111] backdrop-blur-xs hover:border-[#111111]/40 hover:bg-white/85',
  };

  const badgeStyles =
    variant === 'dark'
      ? 'bg-white text-[#0a0a0a]'
      : 'bg-[#0a0a0a] text-white';

  const paddingStyles = withArrow
    ? 'py-1.5 pl-6 pr-1.5'
    : 'py-3.5 px-7';

  const innerContent = (
    <span
      className={`group/pill inline-flex items-center gap-3 whitespace-nowrap rounded-full text-sm font-medium transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.035] active:scale-[0.985] ${variantStyles[variant]} ${paddingStyles} ${className}`}
    >
      <span>{children}</span>
      {withArrow && (
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-base transition-colors ${badgeStyles}`}
        >
          {arrow === 'up-right' ? (
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/pill:translate-x-[2px] group-hover/pill:-translate-y-[2px]" />
          ) : (
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/pill:translate-x-[3px]" />
          )}
        </span>
      )}
    </span>
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className="inline-block">
        {innerContent}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { variant: _v, withArrow: _wa, arrow: _a, children: _c, className: _cl, ...anchorProps } = props;
    return (
      <a {...anchorProps} className="inline-block">
        {innerContent}
      </a>
    );
  }

  const { variant: _v, withArrow: _wa, arrow: _a, children: _c, className: _cl, ...buttonProps } =
    props as PillButtonAsButton;
  return (
    <button type={buttonProps.type ?? 'button'} {...buttonProps} className="inline-block">
      {innerContent}
    </button>
  );
}

/* ---------- LineReveal ---------- */

interface LineRevealProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  delay?: number;
  lineStagger?: number;
  gateReady?: boolean;
}

export function LineReveal({
  lines,
  as = 'h2',
  id,
  className = '',
  delay = 0,
  lineStagger = 0.1,
  gateReady,
}: LineRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag id={id} className={className}>
      {lines.map((line, index) => {
        if (prefersReducedMotion) {
          return (
            <span key={index} className="block">
              {line}
            </span>
          );
        }

        const motionProps =
          gateReady !== undefined
            ? {
                initial: { y: '105%', opacity: 0 },
                animate: gateReady ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 },
              }
            : {
                initial: { y: '105%', opacity: 0 },
                whileInView: { y: '0%', opacity: 1 },
                viewport: { once: true, amount: 0.2 },
              };

        return (
          <span key={index} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              {...motionProps}
              transition={{
                duration: 0.9,
                delay: delay + index * lineStagger,
                ease: [0.215, 0.61, 0.355, 1],
              }}
              className="block"
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------- WordReveal ---------- */

interface WordRevealSegment {
  text: string;
  className?: string;
}

interface WordRevealProps {
  segments: WordRevealSegment[];
  className?: string;
}

export function WordReveal({ segments, className = '' }: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  let wordIndex = 0;

  return (
    <h2 className={className}>
      {segments.map((segment, segIdx) => {
        const words = segment.text.split(' ');
        return (
          <span key={segIdx} className={segment.className}>
            {words.map((word, wIdx) => {
              const currentIdx = wordIndex++;
              const trailingSpace = wIdx < words.length - 1 || segIdx < segments.length - 1 ? ' ' : '';

              if (prefersReducedMotion) {
                return (
                  <span key={`${segIdx}-${wIdx}`}>
                    {word}
                    {trailingSpace}
                  </span>
                );
              }

              return (
                <motion.span
                  key={`${segIdx}-${wIdx}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: Math.min(currentIdx * 0.032, 0.9),
                    ease: [0.165, 0.84, 0.44, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                  {trailingSpace ? '\u00A0' : ''}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </h2>
  );
}

/* ---------- AnimatedLink ---------- */

interface AnimatedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  className?: string;
}

export function AnimatedLink({ children, className = '', ...rest }: AnimatedLinkProps) {
  return (
    <a
      {...rest}
      className={`group inline-flex items-center text-white/65 transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:translate-x-1 hover:text-white ${className}`}
    >
      {children}
    </a>
  );
}
