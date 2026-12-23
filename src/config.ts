import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "浮石记",
	subtitle: "记录折腾、工具和想明白的事",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 195, // Electric cyan, tuned for the deep-space grid identity
		fixed: true, // One deliberate palette: the theme is a dark holographic HUD
	},
	banner: {
		enable: true,
		src: "/banner.jpg", // Original homepage hero: floating crystal over a grid horizon
		plainSrc: "/banner-plain.jpg", // Text-free beacon scene for sub-pages
		position: "center",
		credit: {
			enable: false,
			text: "浮石记原创视觉",
			url: "",
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the site icons in /public/favicon
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/Black-S-YLL",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar.png", // Original crystal emblem created for 浮石记
	name: "浮石记",
	bio: "一块浮在数据网格上的石头，记录折腾、工具和想明白的事。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Black-S-YLL",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
