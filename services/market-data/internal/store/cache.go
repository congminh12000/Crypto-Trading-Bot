package store

import "sync"

// PriceCache stores latest prices per symbol.
type PriceCache struct {
	mu     sync.RWMutex
	prices map[string]string
}

// NewPriceCache creates a concurrent-safe symbol price cache.
func NewPriceCache() *PriceCache {
	return &PriceCache{
		prices: map[string]string{},
	}
}

// Set stores a latest price for a symbol.
func (c *PriceCache) Set(symbol, price string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.prices[symbol] = price
}

// Get returns the cached price for a symbol.
func (c *PriceCache) Get(symbol string) (string, bool) {
	c.mu.RLock()
	defer c.mu.RUnlock()
	price, ok := c.prices[symbol]
	return price, ok
}
