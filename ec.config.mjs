// @ts-check
import { defineEcConfig } from '@astrojs/starlight/expressive-code';

/* Code colours of the home page: light ink text, pink keywords, amber annotations, green strings, blue types. */
const obsessionDark = {
	name: 'obsession-dark',
	type: 'dark',
	colors: {
		'editor.background': '#141417',
		'editor.foreground': '#f3f3f5',
		'editorLineNumber.foreground': '#55555d',
		'editor.selectionBackground': '#34343c',
	},
	tokenColors: [
		{ scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#7a7a83', fontStyle: 'italic' } },
		{
			scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'constant.language', 'variable.language'],
			settings: { foreground: '#ff7ab0' },
		},
		{ scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#f3f3f5' } },
		{ scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#c6ec8f' } },
		{ scope: ['constant.numeric'], settings: { foreground: '#ffa167' } },
		{
			scope: [
				'storage.type.annotation',
				'storage.type.annotation.java',
				'punctuation.definition.annotation',
				'punctuation.definition.annotation.java',
				'meta.declaration.annotation',
			],
			settings: { foreground: '#f5b86a' },
		},
		{
			scope: [
				'entity.name.type',
				'entity.name.class',
				'support.class',
				'storage.type.java',
				'storage.type.generic.java',
				'storage.type.object.array.java',
				'entity.other.inherited-class',
			],
			settings: { foreground: '#7cc0ff' },
		},
		{ scope: ['storage.type.primitive', 'storage.type.primitive.java'], settings: { foreground: '#ff7ab0' } },
		{ scope: ['entity.name.function', 'variable', 'variable.other'], settings: { foreground: '#f3f3f5' } },
		{ scope: ['entity.name.tag'], settings: { foreground: '#ff7ab0' } },
		{ scope: ['entity.other.attribute-name'], settings: { foreground: '#f5b86a' } },
	],
};

export default defineEcConfig({
	themes: [obsessionDark],
	useStarlightUiThemeColors: false,
	styleOverrides: {
		borderRadius: '0',
		borderWidth: '1px',
		borderColor: 'transparent',
		codeBackground: '#141417',
		codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
		codeFontSize: '13.5px',
		codeFontWeight: '400',
		codeLineHeight: '1.7',
		codePaddingBlock: '20px',
		codePaddingInline: '24px',
		uiFontFamily: "'Geist', system-ui, sans-serif",
		frames: {
			frameBoxShadowCssValue: 'none',
			editorTabBarBackground: '#141417',
			editorTabBarBorderBottomColor: '#222227',
			editorActiveTabBackground: '#141417',
			editorActiveTabForeground: '#c2c2c9',
			editorActiveTabIndicatorTopColor: 'transparent',
			editorActiveTabIndicatorBottomColor: 'transparent',
			terminalTitlebarBackground: '#141417',
			terminalTitlebarBorderBottomColor: '#222227',
			terminalBackground: '#141417',
			inlineButtonBorder: 'transparent',
			inlineButtonForeground: '#94949d',
			inlineButtonBackgroundIdleOpacity: '0',
			inlineButtonBackgroundHoverOrFocusOpacity: '0.08',
		},
	},
});
