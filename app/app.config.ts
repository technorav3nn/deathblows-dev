export default defineAppConfig({
	ui: {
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
