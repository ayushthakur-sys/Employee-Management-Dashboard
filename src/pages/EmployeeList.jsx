import React from "react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  ArrowDownWideNarrow,
  ArrowUpRight,
  Building2,
  Clock3,
  Download,
  Plus,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import { fetchEmployees } from "../features/employees/employeeThunks";
import { selectAllEmployees } from "../features/employees/employeeSlice";
import EmployeeTable from "../components/EmployeeTable";
import Loader from "../components/Loader";

const departmentOf = (employee) =>
  employee.company?.department || employee.department || "";
export default function EmployeeList() {
  const dispatch = useDispatch();
  const employees = useSelector(selectAllEmployees);
  const { fetchStatus, fetchError, lastRefreshed, localEmployees } =
    useSelector((state) => state.employees);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: "id", direction: "asc" });
  const [page, setPage] = useState(1);
  const loading = fetchStatus === "idle" || fetchStatus === "loading";
  useEffect(() => {
    let activeRequest;
    let interval;
    const refresh = () => {
      if (!activeRequest) {
        activeRequest = dispatch(fetchEmployees());
        activeRequest.finally(() => {
          activeRequest = null;
        });
      }
    };
    const initialFetch = window.setTimeout(() => {
      refresh();
      interval = window.setInterval(refresh, 60000);
    }, 0);
    return () => {
      window.clearTimeout(initialFetch);
      if (interval) window.clearInterval(interval);
      activeRequest?.abort();
    };
  }, [dispatch]);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const result = employees.filter((employee) => {
      const values = [
        employee.id,
        employee.firstName,
        employee.lastName,
        employee.email,
        employee.gender,
        employee.age,
        employee.phone,
        departmentOf(employee),
      ];
      if (
        needle &&
        !values.some((value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(needle),
        )
      )
        return false;
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const actual =
          key === "department" ? departmentOf(employee) : employee[key];
        const normalized = String(actual ?? "").toLowerCase();
        const expected = value.toLowerCase();
        return ["gender", "department"].includes(key)
          ? normalized === expected
          : normalized.includes(expected);
      });
    });
    const valueOf = (employee) =>
      sort.key === "department" ? departmentOf(employee) : employee[sort.key];
    return result.sort((a, b) => {
      const left = valueOf(a),
        right = valueOf(b);
      const cmp =
        typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left ?? "").localeCompare(String(right ?? ""), undefined, {
              numeric: true,
              sensitivity: "base",
            });
      return sort.direction === "asc" ? cmp : -cmp;
    });
  }, [employees, query, filters, sort]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / 10));
  useEffect(
    () => setPage((current) => Math.min(current, pageCount)),
    [pageCount],
  );
  const rows = filtered.slice((page - 1) * 10, page * 10);
  const departments = [
    ...new Set(employees.map(departmentOf).filter(Boolean)),
  ].sort();
  const dateLabel = lastRefreshed
    ? new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(lastRefreshed))
    : "Not yet";
  const toggleSort = (key) =>
    setSort((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
  const exportCsv = () => {
    const headers = [
      "ID",
      "First name",
      "Last name",
      "Email",
      "Gender",
      "Age",
      "Phone",
      "Department",
    ];
    const quote = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const csv = [
      headers,
      ...filtered.map((e) => [
        e.id,
        e.firstName,
        e.lastName,
        e.email,
        e.gender,
        e.age,
        e.phone,
        departmentOf(e),
      ]),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "employees.csv";
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="employee-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            PEOPLE DIRECTORY <span>·</span> 2026
          </div>
          <h1>
            Your people, <em>at a glance.</em>
          </h1>
          <p className="page-subtitle">
            A little more connected, a lot more organized.
          </p>
        </div>
        <div className="heading-actions">
          <button
            className="button button-secondary"
            onClick={() => dispatch(fetchEmployees())}
            disabled={loading}
          >
            <RefreshCw size={15} className={loading ? "spin" : ""} /> Refresh
          </button>
          <Link to="/employees/add" className="button button-primary">
            <Plus size={17} /> Add employee
          </Link>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-head">
            <span>Total employees</span>
            <span className="stat-icon violet">
              <UsersRound size={17} />
            </span>
          </div>
          <div className="stat-value">{loading ? "—" : employees.length}</div>
          <div className="stat-foot">
            <span className="stat-positive">
              ↗ {localEmployees.length ? `+${localEmployees.length}` : "Live"}
            </span>
            <span>
              {localEmployees.length
                ? "added this session"
                : "from your directory"}
            </span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-head">
            <span>Departments</span>
            <span className="stat-icon peach-icon">
              <Building2 size={17} />
            </span>
          </div>
          <div className="stat-value">{loading ? "—" : departments.length}</div>
          <div className="stat-foot">Across the organization</div>
        </div>
        <div className="stat-card refresh-stat">
          <div className="stat-head">
            <span>Last refreshed</span>
            <span className="stat-icon green-icon">
              <Clock3 size={17} />
            </span>
          </div>
          <div className="stat-value refresh-value">{dateLabel}</div>
          <div className="stat-foot">
            <span className="live-tag">
              <i /> Auto-refresh every 60 sec
            </span>
          </div>
        </div>
      </div>
      <section className="directory-card">
        <div className="directory-heading">
          <div>
            <h2>
              The directory{" "}
              <span className="count-badge">{filtered.length}</span>
            </h2>
            <p>All the people who make it happen.</p>
          </div>
          <div className="directory-actions">
            <button className="button button-tertiary" onClick={exportCsv}>
              <Download size={15} /> Export
            </button>
            <button
              className="button button-tertiary sort-indicator"
              onClick={() => toggleSort(sort.key)}
            >
              <ArrowDownWideNarrow size={15} /> Sort
            </button>
          </div>
        </div>
        {fetchError && (
          <div className="error-banner">
            <span>{fetchError}</span>
            <button onClick={() => dispatch(fetchEmployees())}>
              Try again
            </button>
          </div>
        )}
        {loading && employees.length === 0 ? (
          <Loader />
        ) : (
          <EmployeeTable
            employees={rows}
            departments={departments}
            query={query}
            onQueryChange={(value) => {
              setQuery(value);
              setPage(1);
            }}
            onClear={() => {
              setQuery("");
              setFilters({});
              setPage(1);
            }}
            filters={filters}
            onFilterChange={(value) => {
              setFilters(value);
              setPage(1);
            }}
            sort={sort}
            onSort={toggleSort}
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
            total={filtered.length}
            loading={false}
          />
        )}
        {fetchStatus === "failed" && employees.length > 0 && (
          <div className="stale-note">
            <Clock3 size={13} /> Showing previously loaded data · last refreshed{" "}
            {dateLabel}
          </div>
        )}
      </section>
      <div className="page-note">
        <span>
          <span className="note-star">✳</span> Great teams start with knowing
          each other.
        </span>
        <span>
          PeopleOS <span className="note-separator">·</span> Your team,
          together. <ArrowUpRight size={12} />
        </span>
      </div>
    </div>
  );
}
