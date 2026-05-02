'use client';

import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import type { Account, AccountType } from '@/lib/types';
import { mockAccounts } from '@/lib/mock-data';

interface AddAccountFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (account: Partial<Account>) => void;
}

const accountTypes: { value: AccountType; label: string }[] = [
    { value: 'asset', label: 'Asset' },
    { value: 'liability', label: 'Liability' },
    { value: 'equity', label: 'Equity' },
    { value: 'income', label: 'Income' },
    { value: 'expense', label: 'Expense' },
];

export function AddAccountForm({ open, onOpenChange, onSubmit }: AddAccountFormProps) {
    const [formData, setFormData] = useState({
        code: '',
        name: '',
        name_nepali: '',
        type: '' as AccountType | '',
        parent_id: '',
        opening_balance: '0.00',
        description: '',
        is_active: true,
        is_bank_account: false,
        is_cash_account: false,
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const parentAccounts = mockAccounts.filter(a => !a.parent_id);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.code.trim()) newErrors.code = 'Account code is required';
        if (!formData.name.trim()) newErrors.name = 'Account name is required';
        if (!formData.type) newErrors.type = 'Account type is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({
                ...formData,
                type: formData.type as AccountType,
                parent_id: formData.parent_id ? parseInt(formData.parent_id) : undefined,
            });
            resetForm();
            onOpenChange(false);
        }
    };

    const resetForm = () => {
        setFormData({
            code: '',
            name: '',
            name_nepali: '',
            type: '',
            parent_id: '',
            opening_balance: '0.00',
            description: '',
            is_active: true,
            is_bank_account: false,
            is_cash_account: false,
        });
        setErrors({});
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Add New Account</DialogTitle>
                    <DialogDescription>
                        Create a new account in your chart of accounts
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="code">Account Code *</Label>
                            <Input
                                id="code"
                                placeholder="e.g., 1001"
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                className={errors.code ? 'border-red-500' : ''}
                            />
                            {errors.code && <p className="text-xs text-red-500">{errors.code}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="type">Account Type *</Label>
                            <Select
                                value={formData.type}
                                onValueChange={(v) => setFormData({ ...formData, type: v as AccountType })}
                            >
                                <SelectTrigger className={errors.type ? 'border-red-500' : ''}>
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {accountTypes.map((type) => (
                                        <SelectItem key={type.value} value={type.value}>
                                            {type.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.type && <p className="text-xs text-red-500">{errors.type}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="name">Account Name *</Label>
                        <Input
                            id="name"
                            placeholder="Enter account name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={errors.name ? 'border-red-500' : ''}
                        />
                        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="name_nepali">Account Name (Nepali)</Label>
                        <Input
                            id="name_nepali"
                            placeholder="नेपाली नाम"
                            value={formData.name_nepali}
                            onChange={(e) => setFormData({ ...formData, name_nepali: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="parent">Parent Account</Label>
                            <Select
                                value={formData.parent_id}
                                onValueChange={(v) => setFormData({ ...formData, parent_id: v === "none" ? "" : v })}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="None (Top Level)" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">None (Top Level)</SelectItem>
                                    {parentAccounts.map((account) => (
                                        <SelectItem key={account.id} value={account.id.toString()}>
                                            {account.code} - {account.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="opening_balance">Opening Balance</Label>
                            <Input
                                id="opening_balance"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={formData.opening_balance}
                                onChange={(e) => setFormData({ ...formData, opening_balance: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            placeholder="Optional description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={2}
                        />
                    </div>

                    <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-2">
                            <Switch
                                id="is_active"
                                checked={formData.is_active}
                                onCheckedChange={(v) => setFormData({ ...formData, is_active: v })}
                            />
                            <Label htmlFor="is_active">Active</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Switch
                                id="is_bank_account"
                                checked={formData.is_bank_account}
                                onCheckedChange={(v) => setFormData({ ...formData, is_bank_account: v })}
                            />
                            <Label htmlFor="is_bank_account">Bank Account</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Switch
                                id="is_cash_account"
                                checked={formData.is_cash_account}
                                onCheckedChange={(v) => setFormData({ ...formData, is_cash_account: v })}
                            />
                            <Label htmlFor="is_cash_account">Cash Account</Label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">Create Account</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}