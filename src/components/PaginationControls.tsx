import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

type PaginationControlsProps = {
	currentPage: number;
	totalPages: number;	
	onPageChange: (page: number) => void;
};

export function PaginationControls({
	currentPage,
	totalPages,
	onPageChange,	
}: PaginationControlsProps) {
	

	return (
		<Pagination>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious
						onClick={() => onPageChange(currentPage - 1)}
						className={
							currentPage === 1 ? "pointer-events-none opacity-50" : ""
						}
					/>
				</PaginationItem>

				{[...Array(totalPages)]
					.slice(0, 5) //premier parametre obtenir 0, 5 , 10 etc // deuxieme parametre obtenir 5, 10 , 15 etc
					.map((_, i) => {
						const pageNumber = i + 1;
						return (
							<PaginationItem key={pageNumber}>
								<PaginationLink
									isActive={pageNumber === currentPage}
									onClick={() => onPageChange(pageNumber)}
								>
									{pageNumber}
								</PaginationLink>
							</PaginationItem>
						);
					})}

				{totalPages > 5 && (
					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
				)}

				<PaginationItem>
					<PaginationNext
						onClick={() => onPageChange(currentPage + 1)}
						className={
							currentPage === totalPages ? "pointer-events-none opacity-50" : ""
						}
					/>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}
