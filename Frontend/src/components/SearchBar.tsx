
interface SearchBarProps {
    onChange: (value: string) => void
}

export const SearchBar = ({onChange}: SearchBarProps) => {
    return (
        <input 
            type="text"
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search Users"
            className="flex p-2 border border-gray-300 rounded mb-2"
        />
    );
}