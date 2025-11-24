import { useEffect, useState } from "react";
import { SearchBar } from "./SearchBar";
import { fetchUsers, type User } from "../utils/api";
import { useDebounce } from "../hooks/useDebounce";

export const Home = () => {

    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [users, setUsers] = useState<User[]>([]);

    const debouncedSearch = useDebounce(search);

    useEffect(() => {
        const loadUsers = async () => {
            setLoading(true);

            const users = await fetchUsers(debouncedSearch);
            setUsers(users);

            setLoading(false);
        }

        loadUsers();
    }, [debouncedSearch]);

    return (
        <div className="p-2">
            <SearchBar onChange={setSearch} />

            {loading && <div>Loading...</div>}

            {!loading && (
                users.map((user) => {
                    return (
                        <div key={user.id} >
                            {user.name}
                        </div>
                    )
                })
            )}

            {!loading && users.length === 0 && (
                <div>No users found.</div>
            )}
        </div>
    );
}