// @ts-check
import { defineEcConfig } from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';

/**
 * Expressive Code — typewriter "paper & ink" code blocks.
 * Theme switching follows the site's [data-theme] attribute (see ThemeToggle).
 */
export default defineEcConfig({
  themes: ['kanagawa-lotus', 'vesper'],
  useDarkModeMediaQuery: false,
  themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
  plugins: [pluginLineNumbers(), pluginCollapsibleSections()],
  defaultProps: {
    wrap: true,
    preserveIndent: true,
    showLineNumbers: false,
    // Shell snippets read best as terminal frames
    overridesByLang: {
      'bash,sh,shell,zsh,console': { frame: 'terminal' },
    },
  },
  shiki: {
    langAlias: {
      env: 'ini',
      flutter: 'dart',
      gradle: 'groovy',
    },
  },
  styleOverrides: {
    borderRadius: '4px',
    borderWidth: '1px',
    borderColor: 'var(--color-border)',
    codeBackground: 'var(--color-code-bg)',
    codeFontFamily: 'var(--font-mono)',
    codeFontSize: '0.875rem',
    codeLineHeight: '1.7',
    codePaddingBlock: '1.1rem',
    codePaddingInline: '1.35rem',
    uiFontFamily: 'var(--font-accent)',
    uiFontSize: '0.75rem',
    focusBorder: 'var(--color-accent)',
    scrollbarThumbColor: 'var(--color-border)',
    scrollbarThumbHoverColor: 'var(--color-text-muted)',
    codeSelectionBackground: 'var(--color-accent-muted)',
    frames: {
      shadowColor: 'transparent',
      frameBoxShadowCssValue: 'none',
      editorBackground: 'var(--color-code-bg)',
      terminalBackground: 'var(--color-code-bg)',
      editorTabBarBackground: 'var(--color-surface-raised)',
      editorTabBarBorderBottomColor: 'var(--color-border)',
      editorActiveTabBackground: 'var(--color-code-bg)',
      editorActiveTabForeground: 'var(--color-text)',
      editorActiveTabIndicatorTopColor: 'var(--color-accent)',
      editorActiveTabIndicatorBottomColor: 'transparent',
      editorActiveTabBorderColor: 'var(--color-border)',
      terminalTitlebarBackground: 'var(--color-surface-raised)',
      terminalTitlebarForeground: 'var(--color-text-secondary)',
      terminalTitlebarBorderBottomColor: 'var(--color-border)',
      terminalTitlebarDotsForeground: 'var(--color-text-muted)',
      terminalTitlebarDotsOpacity: '0.55',
      inlineButtonBackground: 'var(--color-text)',
      inlineButtonForeground: 'var(--color-text)',
      inlineButtonBorder: 'var(--color-border)',
      tooltipSuccessBackground: 'var(--color-text)',
      tooltipSuccessForeground: 'var(--color-bg)',
    },
    textMarkers: {
      markBackground: 'var(--color-accent-muted)',
      markBorderColor: 'var(--color-accent)',
    },
  },
});
