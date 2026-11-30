import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Table, Column } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SearchInput, Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { Plus, Trash2, Tag } from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Enterprise Cloud Gateway',
    sku: 'ECG-1002',
    category: 'Networking',
    price: 1299.0,
    stock: 45,
    status: 'in_stock',
  },
  {
    id: 'prod-2',
    name: 'Microservice API Accelerator',
    sku: 'MAA-4008',
    category: 'Software License',
    price: 499.0,
    stock: 120,
    status: 'in_stock',
  },
  {
    id: 'prod-3',
    name: 'Dedicated Hardware Security Module (HSM)',
    sku: 'HSM-9001',
    category: 'Security Hardware',
    price: 4500.0,
    stock: 3,
    status: 'low_stock',
  },
  {
    id: 'prod-4',
    name: 'Telemetry Aggregation Node',
    sku: 'TAN-3004',
    category: 'Monitoring',
    price: 750.0,
    stock: 0,
    status: 'out_of_stock',
  },
  {
    id: 'prod-5',
    name: 'Zero-Trust Identity Connector',
    sku: 'ZTC-5520',
    category: 'Identity',
    price: 890.0,
    stock: 28,
    status: 'in_stock',
  },
];

export const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [prodName, setProdName] = useState('');
  const [prodSku, setProdSku] = useState('');
  const [prodCategory, setProdCategory] = useState('Networking');
  const [prodPrice, setProdPrice] = useState('299.00');
  const [prodStock, setProdStock] = useState('25');

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodSku) return;

    const stockNum = parseInt(prodStock) || 0;
    const newProd: ProductItem = {
      id: `prod-${Date.now()}`,
      name: prodName,
      sku: prodSku,
      category: prodCategory,
      price: parseFloat(prodPrice) || 0,
      stock: stockNum,
      status: stockNum > 10 ? 'in_stock' : stockNum > 0 ? 'low_stock' : 'out_of_stock',
    };

    setProducts([newProd, ...products]);
    setProdName('');
    setProdSku('');
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const columns: Column<ProductItem>[] = [
    {
      key: 'name',
      header: 'Product Details',
      render: (item) => (
        <div>
          <div className="font-semibold text-slate-900 dark:text-white">{item.name}</div>
          <div className="text-xs font-mono text-slate-400">SKU: {item.sku}</div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (item) => (
        <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
          <Tag className="h-3 w-3 text-slate-400" />
          {item.category}
        </span>
      ),
    },
    {
      key: 'price',
      header: 'Price (USD)',
      render: (item) => (
        <span className="font-semibold text-slate-900 dark:text-white">
          ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      key: 'stock',
      header: 'Inventory',
      render: (item) => (
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {item.stock} units
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Stock Status',
      render: (item) => {
        const variant =
          item.status === 'in_stock'
            ? 'success'
            : item.status === 'low_stock'
            ? 'warning'
            : 'danger';
        const label =
          item.status === 'in_stock'
            ? 'In Stock'
            : item.status === 'low_stock'
            ? 'Low Reserve'
            : 'Depleted';
        return <Badge variant={variant} size="sm">{label}</Badge>;
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (item) => (
        <div className="flex items-center justify-end gap-1">
          <Protected
            permission="products:manage"
            fallback={
              <span className="text-2xs text-slate-400 italic">Read-Only</span>
            }
          >
            <Button
              variant="ghost"
              size="sm"
              className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              icon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={() => handleDelete(item.id)}
            />
          </Protected>
        </div>
      ),
    },
  ];

  return (
    <Protected
      permission="products:view"
      fallback={
        <AccessDeniedState
          title="Product Catalog Restricted"
          message="Your role cannot view product inventories."
          requiredRole="products:view"
        />
      }
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Enterprise Catalog & Assets
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage inventory items, SKUs, product pricing tiers, and hardware distributions.
            </p>
          </div>

          <Protected permission="products:manage">
            <Button
              variant="primary"
              size="md"
              icon={<Plus className="h-4 w-4" />}
              onClick={() => setIsModalOpen(true)}
            >
              Add Product Item
            </Button>
          </Protected>
        </div>

        {/* Search */}
        <Card className="p-4">
          <div className="max-w-md">
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products by SKU, name, category..."
            />
          </div>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden p-0">
          <Table columns={columns} data={filteredProducts} />
        </Card>

        {/* Add Product Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Register New Catalog Item"
          description="Enter inventory details and pricing information."
        >
          <form onSubmit={handleCreateProduct} className="space-y-4">
            <Input
              label="Item Name"
              required
              placeholder="e.g. Acme Edge Router v2"
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="SKU Code"
                required
                placeholder="e.g. AER-901"
                value={prodSku}
                onChange={(e) => setProdSku(e.target.value)}
              />
              <Input
                label="Category"
                required
                value={prodCategory}
                onChange={(e) => setProdCategory(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Unit Price ($)"
                type="number"
                step="0.01"
                required
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
              />
              <Input
                label="Initial Quantity"
                type="number"
                required
                value={prodStock}
                onChange={(e) => setProdStock(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Register Product
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </Protected>
  );
};
