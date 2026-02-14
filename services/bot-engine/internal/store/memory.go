package store

import (
	"errors"
	"sync"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
)

// BotStore abstracts bot persistence for the strategy engine.
type BotStore interface {
	Upsert(bot domain.Bot) error
	Get(id string) (domain.Bot, error)
	ListBySymbol(symbol string) []domain.Bot
	ListAll() []domain.Bot
}

// MemoryBotStore is an in-memory implementation of BotStore.
type MemoryBotStore struct {
	mu   sync.RWMutex
	bots map[string]domain.Bot
}

// NewMemoryBotStore creates a new in-memory bot store.
func NewMemoryBotStore() *MemoryBotStore {
	return &MemoryBotStore{
		bots: map[string]domain.Bot{},
	}
}

// Upsert inserts or replaces a bot entry.
func (m *MemoryBotStore) Upsert(bot domain.Bot) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.bots[bot.ID] = bot
	return nil
}

// Get fetches a bot by ID.
func (m *MemoryBotStore) Get(id string) (domain.Bot, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	bot, ok := m.bots[id]
	if !ok {
		return domain.Bot{}, errors.New("bot not found")
	}
	return bot, nil
}

// ListBySymbol returns all bots bound to the provided symbol.
func (m *MemoryBotStore) ListBySymbol(symbol string) []domain.Bot {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]domain.Bot, 0)
	for _, bot := range m.bots {
		switch cfg := bot.Config.(type) {
		case domain.GridConfig:
			if cfg.Symbol == symbol {
				out = append(out, bot)
			}
		case domain.DCAConfig:
			if cfg.Symbol == symbol {
				out = append(out, bot)
			}
		}
	}
	return out
}

// ListAll returns all currently stored bots.
func (m *MemoryBotStore) ListAll() []domain.Bot {
	m.mu.RLock()
	defer m.mu.RUnlock()
	out := make([]domain.Bot, 0, len(m.bots))
	for _, bot := range m.bots {
		out = append(out, bot)
	}
	return out
}
