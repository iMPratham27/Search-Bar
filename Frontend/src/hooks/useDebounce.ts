import { useEffect, useState } from "react"

export const useDebounce = <T>(value: T, delay = 500) => {

    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // cancel previous timer before starting new one
        return () => clearTimeout(timeout) 
    }, [value, delay]);

    return debouncedValue;
}