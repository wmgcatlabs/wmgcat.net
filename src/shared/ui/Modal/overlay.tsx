import { useModal } from "@/shared/lib";
import Modal from ".";
import { LuX } from "react-icons/lu";
import { AnimatePresence, motion } from "motion/react";

const ModalOverlay: React.FC = () => {
	const {
		open,
		content,
		setOpen
	} = useModal();
	
	return (
		<AnimatePresence
			initial={true}
			mode="wait"
		>
			{open && (
				<motion.div
					className="fixed top-0 left-0 w-screen h-screen bg-black/50 z-1000 flex justify-center items-center"
					onClick={(e) => {
						if (e.target !== e.currentTarget)
							return;

						setOpen(false);
					}}
					initial={{ opacity: 0 }}
					animate={{ opacity: open ? 1 : 0 }}
					exit={{ opacity: 0 }}
				>
					<Modal>
						{content}
					</Modal>
					<LuX
						className="text-text! absolute top-0 right-0 text-4xl m-4 opacity-25 hover:opacity-100 cursor-pointer transition-colors"
						onClick={() => setOpen(false)}
					/>
				</motion.div>
			)}
		</AnimatePresence>
	);
}

export default ModalOverlay;
