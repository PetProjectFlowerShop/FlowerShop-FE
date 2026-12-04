import { useState } from 'react';
import { Box, ClickAwayListener } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { SearchInput } from './SearchInput';
import { SearchDropdown } from './SearchDropdown';
import { useProductSearch } from './useProductSearch';

import { normalizeSearchQuery, isValidSearchQuery } from '@/utils/normalizeSearchQuery';

export function SearchFlowers() {
  const [searchValue, setSearchValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const [searchElement, setSearchElement] = useState<HTMLDivElement | null>(null);

  const navigate = useNavigate();

  const { products, isLoading, isError, isSuccess, isValidSearch, isSearchReady } =
    useProductSearch(searchValue);

  const handleSearch = () => {
    const keyword = normalizeSearchQuery(searchValue);
    if (!isValidSearchQuery(keyword)) return;

    setIsOpen(false);

    navigate(`/catalog?keyword=${encodeURIComponent(keyword)}`);
  };

  const handleClear = () => {
    setSearchValue('');
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }

    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <ClickAwayListener onClickAway={() => setIsOpen(false)}>
      <Box ref={setSearchElement} sx={{ width: '100%' }}>
        <SearchInput
          value={searchValue}
          onChange={(value) => {
            setSearchValue(value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          onClear={handleClear}
        />

        <SearchDropdown
          anchorEl={searchElement}
          open={isOpen && isValidSearch && isSearchReady}
          products={products}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          onClear={handleClear}
          onShowAll={handleSearch}
        />
      </Box>
    </ClickAwayListener>
  );
}
