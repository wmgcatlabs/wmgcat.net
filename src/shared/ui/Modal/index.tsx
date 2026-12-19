import {
	AnimatePresence,
	motion
} from "motion/react";

const Modal: React.FC<{
	children: React.ReactNode;
}> = ({
	children
}) => {
	return (
		<AnimatePresence mode="wait">
			<motion.div
				className="bg-back p-4 rounded-4xl max-w-full min-w-120 flex flex-col gap-4 shadow-2xl"
				initial={{
					opacity: 0,
					scale: 1.25
				}}
				animate={{
					opacity: 1
				}}
				exit={{
					opacity: 0,
					scale: 1.25
				}}
			>
				{children}
			</motion.div>
		</AnimatePresence>
	);
}

export default Modal;
