package binance

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"time"
)

type Client struct {
	baseURL string
	http    *http.Client
}

// PriceTicker is the Binance REST ticker payload.
type PriceTicker struct {
	Symbol string `json:"symbol"`
	Price  string `json:"price"`
}

// NewClient creates a Binance REST client.
func NewClient(baseURL string) *Client {
	return &Client{
		baseURL: baseURL,
		http: &http.Client{
			Timeout: 1500 * time.Millisecond,
		},
	}
}

// GetPrice fetches the latest symbol price from Binance REST.
func (c *Client) GetPrice(ctx context.Context, symbol string) (PriceTicker, error) {
	url := fmt.Sprintf("%s/api/v3/ticker/price?symbol=%s", c.baseURL, symbol)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
	if err != nil {
		return PriceTicker{}, err
	}

	resp, err := c.http.Do(req)
	if err != nil {
		return PriceTicker{}, err
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		return PriceTicker{}, fmt.Errorf("binance status=%d", resp.StatusCode)
	}

	var out PriceTicker
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		return PriceTicker{}, err
	}

	return out, nil
}
