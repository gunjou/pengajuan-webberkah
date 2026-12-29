import { Link, useParams } from "react-router";
import Button from "../components/Button";
import Card from "../components/Card";
import { usePurchaseRequest } from "../hooks/usePurchaseRequests";
import { EDITABLE } from "../utils/status";
import FormPengajuan from "./FormPengajuan";

export default function EditPengajuan() {
  const { id } = useParams();
  const { data: request, isError, error, isFetchedAfterMount, refetch } = usePurchaseRequest(id);

  // Form diisi sekali, jadi menunggu data terbaru, bukan memakai cache.
  if (request && isFetchedAfterMount && EDITABLE.includes(request.status)) {
    return <FormPengajuan key={id} request={request} />;
  }

  if (/^\d+$/.test(id) && !isFetchedAfterMount) {
    return <div aria-busy="true" aria-label="Memuat data" className="h-72 animate-pulse rounded-card bg-white/50" />;
  }

  return (
    <Card className="flex flex-col items-start gap-4 p-6">
      <p className="text-sm text-neutral-600">
        {request
          ? "Pengajuan ini sudah diproses sehingga tidak dapat diedit."
          : (error?.message ?? "Pengajuan tidak ditemukan.")}
      </p>
      {isError && error.status !== 404 && (
        <Button variant="light" onClick={() => refetch()}>
          Muat ulang
        </Button>
      )}
      <Link
        to={request ? `/pengajuan/${id}` : "/"}
        className="text-sm font-semibold text-primary-700 hover:underline"
      >
        {request ? "Lihat pengajuan" : "Ke Beranda"}
      </Link>
    </Card>
  );
}
