import { Search } from "lucide-react";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";

import { Field } from "@/components/ui/field";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";

type SearchbarProps = {
	resultsCount: number;
	onSearch: (value: string) => void;
};

const INITIAL_STATE = "";

const Searchbar = ({ resultsCount, onSearch }: SearchbarProps) => {
	const [value, setValue] = useState<string>(INITIAL_STATE);

	const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setValue(e.target.value);
	};

	const handleReset = () => {
		setValue(INITIAL_STATE);
	};

	useEffect(() => {
		onSearch(value);
	}, [value, onSearch]);

	return (
		<div className="flex flex-col md:flex-row gap-4">
			<div className="grid w-full max-w-sm gap-6">
				<InputGroup>
					<InputGroupInput
						placeholder="Search..."
						onChange={handleOnChange}
						value={value}
						onReset={handleReset}
					/>
					<InputGroupAddon>
						<Search />
					</InputGroupAddon>
					<InputGroupAddon align="inline-end">
						{resultsCount} results
					</InputGroupAddon>
				</InputGroup>
			</div>
			<Field>
				<Select>
					<SelectTrigger>
						<SelectValue placeholder="To filter movies, click here!" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="name">Name</SelectItem>
						<SelectItem value="genre">Genre</SelectItem>
						<SelectItem value="vote">Vote</SelectItem>
						<SelectItem value="date">Date</SelectItem>
					</SelectContent>
				</Select>
			</Field>
		</div>
	);
};
export default Searchbar;
