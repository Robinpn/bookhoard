import React, { useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'

// temporary type for testing
type testBook = {
  name: string
  author: string
  published: number
}
type testBookArr = testBook[]

export const Search = () => {
  const [searchInput, setSearchInput] = useState('')
  const [filteredBooks, setFilteredBooks] = useState<testBookArr>([])

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value

    setSearchInput(value)

    const searchedBooks = testArr.filter((book) =>
      book.name.toLowerCase().includes(searchInput),
    )

    setFilteredBooks(searchedBooks)
    if (value == '') {
      setFilteredBooks([])
    }
  }
  const testArr = [
    {
      name: 'fellowship of the rings',
      author: 'J.R.R Tolkien',
      published: 1954,
    },
    {
      name: 'Red Sister',
      author: 'Mark Lawrence',
      published: 2010,
    },
    {
      name: 'Jade City',
      author: 'Fonda Lee',
      published: 2015,
    },
    {
      name: 'Lightbringer',
      author: 'Brent Weeks',
      published: 2010,
    },
    {
      name: 'Mistborn',
      author: 'Brandon Sanderson',
      published: 2005,
    },
    {
      name: 'Way Of Kings',
      author: 'Brandon Sanderson',
      published: 2003,
    },
  ]
  return (
    <div className="flex flex-col relative">
      <SearchIcon className="absolute top-1 right-1" />
      <input
        className="rounded-2xl w-55 h-8 bg-gray-800 p-2.5"
        type="text"
        name="searchInput"
        value={searchInput}
        onChange={handleInput}
      />
      {searchInput ? (
        <div className="bg-gray-700 h-auto w-full p-1 flex flex-col justify-center items-center absolute top-full">
          {filteredBooks.map((book) => {
            return (
              <div className="border-b border-black m-1 w-full bottom-0 hover:cursor-pointer">
                <p>{book.name}</p>
                <p>{book.author}</p>
                <p>published: {book.published}</p>
              </div>
            )
          })}
        </div>
      ) : (
        <></>
      )}
    </div>
  )
}
