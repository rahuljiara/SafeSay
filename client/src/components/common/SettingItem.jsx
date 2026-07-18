import { Info } from 'lucide-react'

const SettingItem = ({ title, description, defaultChecked }) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <span>{title}</span>

                <div className="group relative">
                    <Info size={16} className="cursor-pointer text-gray-400" />

                    <span className="pointer-events-none absolute left-1/2 top-6 z-10 hidden w-72 -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-3 text-xs text-gray-600 shadow-md group-hover:block">
                        {description}
                    </span>
                </div>
            </div>

            <input type="checkbox" defaultChecked={defaultChecked} />
        </div>
    )
}

export default SettingItem