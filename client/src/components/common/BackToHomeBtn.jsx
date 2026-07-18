import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import routes from '../../route/route'

const BackToHomeBtn = (props) => {
    return (
        <Link
            to={routes.home}
            className={`flex md:hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-center text-gray-700 transition hover:bg-gray-50 ${props.className}`}
        >
            <ArrowLeft size={props.size || 18} />
            <span className="text-sm font-medium">{props.text || ''}</span>
        </Link>
    )
}

export default BackToHomeBtn