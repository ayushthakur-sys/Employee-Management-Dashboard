import React from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BriefcaseBusiness,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
const columns = [
  { key: "id", label: "ID" },
  { key: "firstName", label: "First name" },
  { key: "lastName", label: "Last name" },
  { key: "email", label: "Email" },
  { key: "gender", label: "Gender" },
  { key: "age", label: "Age" },
  { key: "phone", label: "Phone" },
  { key: "department", label: "Department" },
];
const colors = ["lavender", "peach", "mint", "blue", "rose", "gold"];
export default function EmployeeTable({
  employees,
  departments,
  query,
  onQueryChange,
  onClear,
  filters,
  onFilterChange,
  sort,
  onSort,
  page,
  pageCount,
  onPageChange,
  total,
  loading,
}) {
  const departmentOf = (employee) =>
    employee.company?.department || employee.department || "";
  return (
    <>
      <div className="table-toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            aria-label="Search employees"
            placeholder="Search employees…"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </div>
        <div className="toolbar-right">
          <span className="filter-label">
            <SlidersHorizontal size={15} /> Filters
          </span>
          {(Object.values(filters).some(Boolean) || query) && (
            <button className="clear-link" onClick={onClear}>
              <X size={14} /> Clear filters
            </button>
          )}
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>
                  <button
                    className={`th-sort ${sort.key === column.key ? "sorted" : ""}`}
                    onClick={() => onSort(column.key)}
                  >
                    {column.label}
                    {sort.key === column.key ? (
                      sort.direction === "asc" ? (
                        <ArrowUp size={13} />
                      ) : (
                        <ArrowDown size={13} />
                      )
                    ) : (
                      <ArrowUpDown size={12} />
                    )}
                  </button>
                  {["gender", "department"].includes(column.key) ? (
                    <div className="column-filter select-filter">
                      <select
                        aria-label={`Filter by ${column.label}`}
                        value={filters[column.key] || ""}
                        onChange={(event) =>
                          onFilterChange({
                            ...filters,
                            [column.key]: event.target.value,
                          })
                        }
                      >
                        <option value="">All</option>
                        {(column.key === "gender"
                          ? ["male", "female", "other"]
                          : departments
                        ).map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={11} />
                    </div>
                  ) : (
                    <div className="column-filter">
                      <input
                        aria-label={`Filter ${column.label}`}
                        placeholder="Filter"
                        value={filters[column.key] || ""}
                        onChange={(event) =>
                          onFilterChange({
                            ...filters,
                            [column.key]: event.target.value,
                          })
                        }
                      />
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="table-message" colSpan={8}>
                  <span className="spinner" /> Loading employees…
                </td>
              </tr>
            ) : employees.length === 0 ? (
              <tr>
                <td className="table-message empty" colSpan={8}>
                  <div className="empty-icon">
                    <Search size={20} />
                  </div>
                  <strong>No employees found</strong>
                  <span>Try adjusting your search or filters.</span>
                </td>
              </tr>
            ) : (
              employees.map((employee, index) => (
                <tr key={`${employee.id}-${employee.email}`}>
                  <td className="id-cell">
                    {String(employee.id).padStart(3, "0")}
                  </td>
                  <td>
                    <div className="person-cell">
                      <div
                        className={`person-avatar ${colors[index % colors.length]}`}
                      >
                        {`${employee.firstName?.[0] || ""}${employee.lastName?.[0] || ""}`.toUpperCase()}
                      </div>
                      <span>{employee.firstName}</span>
                    </div>
                  </td>
                  <td className="name-cell">{employee.lastName}</td>
                  <td>
                    <a
                      className="contact-cell"
                      href={`mailto:${employee.email}`}
                    >
                      <Mail size={13} />
                      {employee.email}
                    </a>
                  </td>
                  <td>
                    <span
                      className={`gender-pill ${String(employee.gender).toLowerCase()}`}
                    >
                      {employee.gender}
                    </span>
                  </td>
                  <td className="age-cell">{employee.age}</td>
                  <td>
                    <a
                      className="contact-cell phone"
                      href={`tel:${employee.phone}`}
                    >
                      <Phone size={13} />
                      {employee.phone}
                    </a>
                  </td>
                  <td>
                    <span className="department-cell">
                      <BriefcaseBusiness size={13} />
                      {departmentOf(employee) || "—"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          Showing{" "}
          <strong>
            {total === 0 ? 0 : (page - 1) * 10 + 1}–{Math.min(page * 10, total)}
          </strong>{" "}
          of <strong>{total}</strong> employees
        </span>
        <div className="pagination">
          <button
            aria-label="Previous page"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
          >
            <ChevronLeft size={16} />
          </button>
          <span>
            Page <strong>{page}</strong> of <strong>{pageCount}</strong>
          </span>
          <button
            aria-label="Next page"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= pageCount}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
