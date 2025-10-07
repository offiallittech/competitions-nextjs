import React, { useEffect, useState } from "react";
import CertificateNameEditor from "../CertificateNameEditor";
import CertificateInstituteEditor from "../CertificateInstituteEditor";
import CertificateSignatureEditor from "../CertificateSignatureEditor";

const CertificateEditor = ({
  screen,
  certificateDetail,
  setCertificateDetail,
  institute,
  setInstitute,
  signees,
  setSignees,
}) => {
  switch (screen) {
    case "TEXT":
      return (
        <CertificateNameEditor
          certificateDetail={certificateDetail}
          setCertificateDetail={setCertificateDetail}
        />
      );
    case "INSTITUTE":
      return (
        <CertificateInstituteEditor
          certificateDetail={institute}
          setCertificateDetail={setInstitute}
        />
      );
    case "SIGNATURE":
      return (
        <CertificateSignatureEditor
          certificateDetail={signees}
          setCertificateDetail={setSignees}
        />
      );
    default:
      return <div />;
  }
};
export default CertificateEditor;
