import { Box, ClickAwayListener } from '@mui/material';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import { SearchDropdown } from './SearchDropdown';
import { SearchInput } from './SearchInput';
import { useProductSearch } from './useProductSearch';

import { isValidSearchQuery, normalizeSearchQuery } from '@/utils/normalizeSearchQuery';

export function SearchFlowers() {
  const [searchValue, setSearchValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const [searchElement, setSearchElement] = useState<HTMLDivElement | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const appliedKeyword =
    location.pathname === '/catalog' ? (searchParams.get('keyword') ?? '') : '';

  const { products, isFetching, isError, isValidSearch, isSearchReady } =
    useProductSearch(searchValue);

  const handleSearch = () => {
    const keyword = normalizeSearchQuery(searchValue);
    if (!isValidSearchQuery(keyword)) return;

    setIsOpen(false);

    const params =
      location.pathname === '/catalog' ? new URLSearchParams(searchParams) : new URLSearchParams();

    params.set('keyword', keyword);
    params.set('page', '1');

    navigate(`/catalog?${params.toString()}`, {
      state: { scrollToCatalogResults: true },
    });
  };

  const clearAppliedSearch = () => {
    if (location.pathname !== '/catalog') return;

    setSearchParams((currentParams) => {
      if (!currentParams.has('keyword')) return currentParams;

      const params = new URLSearchParams(currentParams);
      params.delete('keyword');
      params.set('page', '1');

      return params;
    });
  };

  const handleClear = () => {
    setSearchValue('');
    setIsOpen(false);
    clearAppliedSearch();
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

  useEffect(() => {
    if (location.pathname !== '/catalog') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearchValue('');
      setIsOpen(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchValue(appliedKeyword);
  }, [appliedKeyword]);

  return (
    <ClickAwayListener onClickAway={() => setIsOpen(false)}>
      <Box ref={setSearchElement} sx={{ width: '100%' }}>
        <SearchInput
          key={location.pathname}
          value={searchValue}
          onChange={(value) => {
            setSearchValue(value);
            setIsOpen(true);

            if (!normalizeSearchQuery(value)) {
              clearAppliedSearch();
            }
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          onClear={handleClear}
        />

        <SearchDropdown
          anchorEl={searchElement}
          open={isOpen && isValidSearch && isSearchReady}
          products={products}
          isFetching={isFetching}
          isError={isError}
          onClear={handleClear}
          onShowAll={handleSearch}
        />
      </Box>
    </ClickAwayListener>
  );
}
