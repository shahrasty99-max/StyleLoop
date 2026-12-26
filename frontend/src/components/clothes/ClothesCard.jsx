import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
export default function ClothesCard({ cloth, canManage, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <Card>
      <p className="text-lg font-semibold text-slate-900">{cloth.title}</p>
      <p className="text-slate-600">{cloth.category}</p>
      <p className="text-sm text-slate-500">
        Size {cloth.size} · {cloth.item_condition}
      </p>
      <p className="mt-3 font-semibold text-brand-700">
        Rent: Rs. {Number(cloth.rent_price)}/day
      </p>
      <p className="text-slate-700">Buy: Rs. {Number(cloth.buy_price)}</p>
      <p className="text-sm text-slate-500">
        Stock {cloth.stock} · {cloth.status}
      </p>
      {canManage && (
        <div className="mt-4 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button variant="danger" onClick={() => onDelete(cloth)}>
                Yes, delete
              </Button>
              <Button variant="outline" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => onEdit(cloth)}>
                Edit
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            </>
          )}
        </div>
      )}
    </Card>
  );
}