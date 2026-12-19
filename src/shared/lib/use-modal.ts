import { create } from "zustand";

const useModal = create<{
	open: boolean;
	content: React.ReactElement | null;
	setOpen: (open: boolean) => void;
	create: (content: React.ReactElement) => void;
}>((set) => ({
	open: false,
	content: null,
	setOpen: (open) => {
		if (!open) {
			set({
				open,
				content: null
			});
			return;
		}

		set({ open });
	},
	create: (content) => set({
		open: true,
		content
	})
}));

export default useModal;
