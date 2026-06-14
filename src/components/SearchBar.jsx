const SearchBar = ({value, onChange, placeholder}) => {
  return (
    <input 
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="border rounded-lg px-3 py-2 w-full"
    />
  )
}

export default SearchBar
