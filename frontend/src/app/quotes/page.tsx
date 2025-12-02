import PricePredictionForm from '@/components/PricePredictionForm';

export default function QuotesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold mb-2">Quote Management</h1>
                <p className="text-gray-400">Manage and generate new freight quotes here.</p>
            </div>

            <PricePredictionForm />
        </div>
    );
}
