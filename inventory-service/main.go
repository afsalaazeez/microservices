package main

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type InventoryItem struct {
	ProductID int `json:"productId"`
	Quantity  int `json:"quantity"`
}

var inventory = map[int]int{
	1: 100, // Laptop
	2: 50,  // Smartphone
	3: 200, // Headphones
}

func main() {
	r := gin.Default()

	r.GET("/inventory/:productId", func(c *gin.Context) {
		idStr := c.Param("productId")
		id, err := strconv.Atoi(idStr)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid Product ID"})
			return
		}

		quantity, exists := inventory[id]
		if !exists {
			c.JSON(http.StatusNotFound, gin.H{"error": "Product not found in inventory"})
			return
		}

		c.JSON(http.StatusOK, InventoryItem{ProductID: id, Quantity: quantity})
	})

	r.POST("/inventory/deduct", func(c *gin.Context) {
		var req InventoryItem
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		currentQty, exists := inventory[req.ProductID]
		if !exists {
			c.JSON(http.StatusNotFound, gin.H{"error": "Product not found"})
			return
		}

		if currentQty < req.Quantity {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Insufficient stock"})
			return
		}

		inventory[req.ProductID] = currentQty - req.Quantity
		c.JSON(http.StatusOK, gin.H{"message": "Stock deducted", "remaining": inventory[req.ProductID]})
	})

	r.Run(":3003")
}
