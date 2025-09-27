function Sidebar(){
    return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 p-4">
      <nav className="flex-1 space-y-1">
        <a
            key={index}
            href="#"
            className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg ${item.active ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <span className={`mr-3 ${item.active ? 'text-blue-600' : 'text-gray-500'}`}></span>

        </a>
        
      </nav>
      <div className="pt-4 mt-4 border-t border-gray-200">
        <a
          href="#"
          className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
        >
          <span className="mr-3 text-gray-500">
            <LogOut size={20} />
          </span>
          Sign Out
        </a>
      </div>
    </aside>
  )
}

export default Sidebar;