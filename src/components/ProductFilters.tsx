import type { Category } from "../api";

interface Props {
    categories: Category[];
    category: string;
    setCategory: (category: string) => void;
    sort: string;
    setSort: (sort: string) => void;
    count: number;
}

export default function ProductFilters({ categories, category, setCategory, sort, setSort, count }: Props) {
    const options = categories.map(item => <option key={item.id} value={item['@id']}>{item.name}</option>);

    return (
        <div>
            <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All categories</option>
                {options}
            </select>
            <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="">Default</option>
                <option value="asc">Price: low to high</option>
                <option value="desc">Price: high to low</option>
            </select>
            <p>{count} products</p>
        </div>
    )
}
