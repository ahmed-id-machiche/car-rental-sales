import dayjs from 'dayjs';
import { IMAGE_BASE_URL } from '../../config';
import React, { useEffect, useState, useMemo } from 'react';
import DataTable from 'react-data-table-component';
import {
  BarChart, Bar, PieChart, Pie, Cell, Tooltip,
  XAxis, YAxis, Legend, ResponsiveContainer
} from 'recharts';
import 'bootstrap/dist/css/bootstrap.min.css';
import "../statistics/stat.css";
import axiosClient from "../../Contextt/axiosClient";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function StatisticsPage() {
  const [stats, setStats] = useState(null);
  const [activeRentals, setActiveRentals] = useState([]);
  const [popularCars, setPopularCars] = useState([]);

  // New states for ended rentals
  const [endedRentals, setEndedRentals] = useState([]);
  const [loadingEnded, setLoadingEnded] = useState(true);
  const [errorEnded, setErrorEnded] = useState(null);
  const [searchTextEnded, setSearchTextEnded] = useState('');
  const [showEndedRentals, setShowEndedRentals] = useState(true);

  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingActive, setLoadingActive] = useState(true);
  const [loadingPopularCars, setLoadingPopularCars] = useState(true);

  const [errorStats, setErrorStats] = useState(null);
  const [errorActive, setErrorActive] = useState(null);
  const [errorPopularCars, setErrorPopularCars] = useState(null);

  const [showSummary, setShowSummary] = useState(true);
  const [showActiveRentals, setShowActiveRentals] = useState(true);

  // Filter states
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedWeek, setSelectedWeek] = useState('');

  // Active rentals search filter
  const [searchText, setSearchText] = useState('');

  // Memoized derived data that updates when stats change
  const { rentalData, revenueData, combinedRevenue, summaryTableData } = useMemo(() => {
    if (!stats) {
      return {
        rentalData: [],
        revenueData: [],
        combinedRevenue: 0,
        summaryTableData: []
      };
    }

    const rentalData = [
      { name: 'Locations actives', value: stats.active_rentals || 0 },
      { name: 'Locations terminées', value: stats.completed_rentals || 0 }
    ];

    const revenueData = [
      { name: 'Revenus des ventes', amount: stats.total_sales_revenue || 0 },
      { name: 'Revenus des locations', amount: stats.total_rental_revenue || 0 }
    ];

    const combinedRevenue = (stats.total_sales_revenue || 0) + (stats.total_rental_revenue || 0);

    const summaryTableData = [
      { metric: 'Revenus totaux des ventes', value: `${stats.total_sales_revenue || 0} MAD` },
      { metric: 'Revenus totaux des locations', value: `${stats.total_rental_revenue || 0} MAD` },
      { metric: 'Revenus combinés totaux', value: `${combinedRevenue} MAD` },
      { metric: 'Nombre total de locations', value: stats.total_rentals || 0 },
      { metric: 'Locations actives', value: stats.active_rentals || 0 },
      { metric: 'Locations terminées', value: stats.completed_rentals || 0 }
    ];

    return { rentalData, revenueData, combinedRevenue, summaryTableData };
  }, [stats]);

  // Filter active rentals by search text
  const filteredActiveRentals = useMemo(() => {
    if (!searchText) return activeRentals;

    const lowerSearch = searchText.toLowerCase();
    return activeRentals.filter(rental => {
      const carInfo = `${rental.car_name} ${rental.model}`.toLowerCase();
      const clientName = `${rental.firstname} ${rental.lastname}`.toLowerCase();
      const clientEmail = rental.email ? rental.email.toLowerCase() : '';
      return (
        carInfo.includes(lowerSearch) ||
        clientName.includes(lowerSearch) ||
        clientEmail.includes(lowerSearch)
      );
    });
  }, [searchText, activeRentals]);

  // Filter ended rentals by search text
  const filteredEndedRentals = useMemo(() => {
    if (!searchTextEnded) return endedRentals;

    const lowerSearch = searchTextEnded.toLowerCase();
    return endedRentals.filter(rental => {
      const carInfo = `${rental.car_name} ${rental.model}`.toLowerCase();
      const clientName = `${rental.firstname} ${rental.lastname}`.toLowerCase();
      const clientEmail = rental.email ? rental.email.toLowerCase() : '';
      return (
        carInfo.includes(lowerSearch) ||
        clientName.includes(lowerSearch) ||
        clientEmail.includes(lowerSearch)
      );
    });
  }, [searchTextEnded, endedRentals]);

  // Fetch statistics with applied filters
  const fetchStats = () => {
    setLoadingStats(true);
    setErrorStats(null);

    const params = new URLSearchParams();
    if (selectedYear) params.append('year', selectedYear);
    if (selectedMonth) params.append('month', selectedMonth);
    if (selectedWeek) params.append('week', selectedWeek);

    axiosClient.get(`/admin/statistics?${params.toString()}`)
      .then(({ data }) => setStats(data))
      .catch(err => setErrorStats(err.message))
      .finally(() => setLoadingStats(false));
  };

  // Fetch active rentals with filters
  const fetchActiveRentals = () => {
    setLoadingActive(true);
    setErrorActive(null);

    const params = new URLSearchParams();
    if (selectedYear) params.append('year', selectedYear);
    if (selectedMonth) params.append('month', selectedMonth);
    if (selectedWeek) params.append('week', selectedWeek);

    axiosClient.get(`/admin/active-rentals?${params.toString()}`)
      .then(({ data }) => setActiveRentals(data))
      .catch(err => setErrorActive(err.message))
      .finally(() => setLoadingActive(false));
  };

  // Fetch ended rentals with filters (new)
  const fetchEndedRentals = () => {
    setLoadingEnded(true);
    setErrorEnded(null);

    const params = new URLSearchParams();
    if (selectedYear) params.append('year', selectedYear);
    if (selectedMonth) params.append('month', selectedMonth);
    if (selectedWeek) params.append('week', selectedWeek);

    axiosClient.get(`/admin/ended-rentals?${params.toString()}`)
      .then(({ data }) => setEndedRentals(data))
      .catch(err => setErrorEnded(err.message))
      .finally(() => setLoadingEnded(false));
  };

  // Fetch popular cars with filters
  const fetchPopularCars = () => {
    setLoadingPopularCars(true);
    setErrorPopularCars(null);

    const params = new URLSearchParams();
    if (selectedYear) params.append('year', selectedYear);
    if (selectedMonth) params.append('month', selectedMonth);
    if (selectedWeek) params.append('week', selectedWeek);

    axiosClient.get(`/admin/popular-cars?${params.toString()}`)
      .then(({ data }) => setPopularCars(data))
      .catch(err => setErrorPopularCars(err.message))
      .finally(() => setLoadingPopularCars(false));
  };

  // Load initial data on component mount
  useEffect(() => {
    fetchStats();
    fetchActiveRentals();
    fetchPopularCars();
    fetchEndedRentals(); // new
  }, []);

  // Optional: Export to PDF with current filters
  const exportToPDF = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedYear) params.append('year', selectedYear);
      if (selectedMonth) params.append('month', selectedMonth);
      if (selectedWeek) params.append('week', selectedWeek);

      const { data } = await axiosClient.get(`/admin/statistics-pdf?${params.toString()}`, {
        responseType: "blob"
      });

      const file = new Blob([data], { type: "application/pdf" });
      const fileURL = window.URL.createObjectURL(file);

      // Open in new tab
      window.open(fileURL, "_blank");
    } catch (e) {
      console.error(e);
    }
  };

  const handleApplyFilters = () => {
    fetchStats();
    fetchActiveRentals();
    fetchPopularCars();
    fetchEndedRentals(); // new
  };

  const handleResetFilters = () => {
    setSelectedYear('');
    setSelectedMonth('');
    setSelectedWeek('');
    setSearchText('');
    setSearchTextEnded(''); // new
    fetchStats();
    fetchActiveRentals();
    fetchPopularCars();
    fetchEndedRentals(); // new
  };

  if (loadingStats || loadingActive || loadingPopularCars || loadingEnded) {  // added loadingEnded
    return <div className="text-center p-4">Chargement des statistiques...</div>;
  }

  if (errorStats || errorActive || errorPopularCars || errorEnded) {  // added errorEnded
    return (
      <div className="text-center text-danger p-4">
        Erreur : {errorStats || errorActive || errorPopularCars || errorEnded}
        <button
          onClick={handleApplyFilters}
          className="btn btn-warning mt-2"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!stats) {
    return <div className="text-center p-4">Aucune donnée disponible</div>;
  }

  const summaryColumns = [
    { name: 'Mesure', selector: row => row.metric, sortable: true },
    { name: 'Valeur', selector: row => row.value, sortable: true }
  ];

  const activeRentalsColumns = [
    {
      name: 'Photo',
      selector: row => row.img,
      cell: row => (
        <img
          src={`${IMAGE_BASE_URL}/${row.img}`}
          alt={row.carName}
          style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
        />
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      width: '80px',
    },
    {
      name: 'Voiture Info',
      selector: row => `${row.car_name}-${row.model}`,
      sortable: true,
    },
    { name: 'Prix', selector: row => `${row.price} MAD`, sortable: true, right: true, width: '100px' },
    {
      name: 'Nom complet',
      selector: row => `${row.firstname} ${row.lastname}`,
      sortable: true,
    },

    {
      name: 'Date Location',
      selector: row => row.rental_date,
      sortable: true,
      cell: row => dayjs(row.rental_date).format('DD/MM/YYYY')
    },
    {
      name: 'Date Retour',
      selector: row => row.return_date,
      sortable: true,
      cell: row => dayjs(row.return_date).format('DD/MM/YYYY')
    },
    {
      name: 'Durée (jours)',
      selector: row => {
        const start = dayjs(row.rental_date);
        const end = dayjs(row.return_date);
        return end.diff(start, 'day') + 1;
      },
      sortable: true,
      right: true,
      width: '100px'
    },
    {
      name: 'Statut',
      selector: row => {
        const today = dayjs();
        const returnDate = dayjs(row.return_date);
        return (today.isBefore(returnDate) || today.isSame(returnDate, 'day')) ? '🟢' : '❌';
      },
      sortable: true,
      style: row => {
        const today = dayjs();
        const returnDate = dayjs(row.return_date);
        return {
          color: (today.isBefore(returnDate) || today.isSame(returnDate, 'day')) ? 'green' : 'red',
          fontWeight: 'bold',
          textAlign: 'center',
          fontSize: '1.2em',
        };
      }
    }
  ];

  // Reuse the same columns for ended rentals
  const endedRentalsColumns = activeRentalsColumns;

  const popularCarsColumns = [
    {
      name: 'Photo',
      selector: row => row.img,
      cell: row => (
        <img
          src={`${IMAGE_BASE_URL}/${row.img}`}
          alt={row.car_name}
          style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
        />
      ),
      width: '80px',
    },
    {
      name: 'Voiture',
      selector: row => `${row.car_name} ${row.model}`,
      sortable: true,
    },
    {
      name: 'Louer',
      selector: row => row.rental_count,
      sortable: true,
      right: true,
    },
    {
      name: 'Revenu généré',
      selector: row => `${row.revenue} MAD`,
      sortable: true,
      right: true,
    },
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);
  const months = [
    { value: '01', label: 'Janvier' }, { value: '02', label: 'Février' }, { value: '03', label: 'Mars' },
    { value: '04', label: 'Avril' }, { value: '05', label: 'Mai' }, { value: '06', label: 'Juin' },
    { value: '07', label: 'Juillet' }, { value: '08', label: 'Août' }, { value: '09', label: 'Septembre' },
    { value: '10', label: 'Octobre' }, { value: '11', label: 'Novembre' }, { value: '12', label: 'Décembre' }
  ];
  const weeks = Array.from({ length: 52 }, (_, i) => (i + 1).toString());

  return (
    <div className="container my-4" id="dashboard">
      {/* Header and Filters */}
      <div className="mb-4">
        <h1 className="h4 fw-bold mb-3">Tableau de bord des statistiques</h1>
        <div className="row g-2 align-items-end">
          <div className="col-md-auto">
            <select
              className="form-select"
              value={selectedYear}
              onChange={e => setSelectedYear(e.target.value)}
            >
              <option value="">Toutes les années</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="col-md-auto">
            <select
              className="form-select"
              value={selectedMonth}
              onChange={e => setSelectedMonth(e.target.value)}
              disabled={!selectedYear}
            >
              <option value="">Tous les mois</option>
              {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
          </div>
          <div className="col-md-auto">
            <select
              className="form-select"
              value={selectedWeek}
              onChange={e => setSelectedWeek(e.target.value)}
              disabled={!selectedYear}
            >
              <option value="">Toutes les semaines</option>
              {weeks.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div className="col-md-auto">
            <button
              className="btn btn-primary w-100"
              onClick={handleApplyFilters}
            >
              Appliquer filtre
            </button>
          </div>
          <div className="col-md-auto">
            <button
              className="btn btn-outline-secondary w-100"
              onClick={handleResetFilters}
            >
              Réinitialiser
            </button>
          </div>
          <div className="col-md-auto">
            <button className="btn btn-outline-danger w-100" onClick={exportToPDF}>
              Exporter en PDF
            </button>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Résumé des revenus</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value} MAD`, 'Montant']} />
                  <Legend />
                  <Bar dataKey="amount" fill="#0d6efd" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Statut des locations</h5>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={rentalData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {rentalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} locations`, 'Nombre']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Summary + Popular Cars Tables side by side */}
      <div className="row mb-4">
        <div className="col-lg-6 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-header d-flex justify-content-between align-items-center" style={{ cursor: "pointer" }} onClick={() => setShowSummary(!showSummary)}>
              <h5 className="mb-0">Résumé</h5>
              <button className="btn btn-sm btn-link">{showSummary ? "−" : "+"}</button>
            </div>
            {showSummary && (
              <div className="card-body p-0">
                <DataTable
                  columns={summaryColumns}
                  data={summaryTableData}
                  noHeader
                  pagination={false}
                  striped
                />
              </div>
            )}
          </div>
        </div>
        <div className="col-lg-6 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-header">
              <h5 className="mb-0">Voitures populaires</h5>
            </div>
            <div className="card-body p-0">
              <DataTable
                columns={popularCarsColumns}
                data={popularCars}
                noHeader
                pagination
                striped
              />
            </div>
          </div>
        </div>
      </div>

      {/* Active Rentals Table */}
      <div className="card shadow-sm">
        <div
          className="card-header d-flex justify-content-between align-items-center"
          onClick={() => setShowActiveRentals(!showActiveRentals)}
          style={{ cursor: "pointer" }}
        >
          <h5 className="mb-0">Locations actives</h5>
          <button className="btn btn-sm btn-link">{showActiveRentals ? "−" : "+"}</button>
        </div>
        {showActiveRentals && (
          <div className="card-body">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Rechercher dans les locations actives"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <DataTable
              columns={activeRentalsColumns}
              data={filteredActiveRentals}
              noHeader
              pagination
              striped
            />
          </div>
        )}
      </div>

      {/* ======= Added Ended Rentals Table ======= */}
      <div className="card shadow-sm mt-4">
        <div
          className="card-header d-flex justify-content-between align-items-center"
          onClick={() => setShowEndedRentals(!showEndedRentals)}
          style={{ cursor: "pointer" }}
        >
          <h5 className="mb-0">Locations terminées</h5>
          <button className="btn btn-sm btn-link">{showEndedRentals ? "−" : "+"}</button>
        </div>
        {showEndedRentals && (
          <div className="card-body">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Rechercher dans les locations terminées"
              value={searchTextEnded}
              onChange={(e) => setSearchTextEnded(e.target.value)}
            />
            <DataTable
              columns={endedRentalsColumns}
              data={filteredEndedRentals}
              noHeader
              pagination
              striped
            />
          </div>
        )}
      </div>
      {/* ======= End Ended Rentals Table ======= */}

    </div>
  );
}
