export default defineAppConfig({
	ui: {
		icons: {
			copy: "i-pixel-clipboard",
			copyCheck: "i-pixel-check",
		},
		prose: {
			h1: {
				slots: {
					base: "mb-0! text-xl",
				},
			},
			h2: {
				slots: {
					base: "mb-0! text-xl",
				},
			},
			h3: {
				slots: {
					base: "mb-0! text-xl",
				},
			},
			h4: {
				slots: {
					base: "mb-0! text-lg",
				},
			},
			p: {
				base: "my-3 leading-7", // Default is usually my-5
			},
			pre: {
				slots: {
					// Adjust font size (e.g., text-xs, text-base) and padding
					base: "text-[0.8rem] px-3 py-2 max-h-96",
					// Optional: scale header and filename to match
					header: "px-3 py-2",
					filename: "text-xs/5",
					copy: "absolute top-[5px] end-[5px] lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 transition",
				},
			},
			code: {
				base: "text-[0.8rem] py-0 px-1 leading-normal",
			},
		},
		colors: {
			primary: "ct-primary",
			secondary: "ctp-blue",
			success: "ctp-green",
			info: "ctp-sapphire",
			warning: "ctp-yellow",
			error: "ctp-red",
			neutral: "ct-neutral",
		},
		button: {
			defaultVariants: {
				size: "sm",
			},
			slots: {
				base: "py-0.5 transition-none",
			},
			variants: {
				size: {
					xs: {
						base: "text-xs py-0.5 ",
					},
					sm: {
						base: "text-sm py-0.5 ",
					},
					md: {
						base: "text-md py-0.5 ",
					},
				},
			},
		},
	},
});
