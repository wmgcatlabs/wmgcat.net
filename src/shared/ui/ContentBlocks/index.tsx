"use client";

/**
 * Content block
 *
 * @example
 * <ContentBlock />
*/
const ContentBlock: React.FC<{
	extend?: React.ReactNode;
	children?: React.ReactNode;
	className?: string;
}> = ({
	extend,
	children,
	className
}) => (
	<div className={`flex flex-col gap-4 w-full pointer-events-none select-none ${className && className || ""}`}>
		<div className="w-full flex flex-col">
			{children}
		</div>
		{(!!extend) && (
			<div className="flex gap-4 justify-center items-center py-4 text-text text-xl">
				<span className="pointer-events-auto">
					{extend}
				</span>
			</div>
		)}
	</div>
);

export default ContentBlock;
