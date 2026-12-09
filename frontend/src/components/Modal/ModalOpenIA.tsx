"use client";

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Markdown from 'react-markdown';
import { FiFileText } from 'react-icons/fi';
import { Button, Modal } from 'react-bootstrap';

import { ModalProps } from '@/interfaces/modalType';
import apiRequest from '@/utils/apiRequest';

interface ReportResponse {
  userReport: { content: string }[];
}

const ModalOpenIA: React.FC<ModalProps> = ({ handleClose }) => {
  const { data: session, status } = useSession();
  const googleId = session?.user?.googleId;
  const [report, setReport] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState(false);

  useEffect(() => {
    if (!googleId) {
      if (status !== 'loading') {
        setIsLoading(false);
        setError(true);
      }
      return;
    }

    let active = true;

    const loadReport = async () => {
      setIsLoading(true);
      setError(false);
      setReport(null);

      try {
        const response = await apiRequest<ReportResponse>({
          endpoint: `/report/${encodeURIComponent(googleId)}`,
          method: 'GET',
        });

        if (active) {
          setReport(response?.userReport?.[0]?.content ?? null);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadReport();
    return () => { active = false; };
  }, [googleId, status]);

  const generateReport = async () => {
    if (!googleId || isGenerating) return;

    setIsGenerating(true);
    setGenerationError(false);

    try {
      const response = await apiRequest<{ content: string }>({
        endpoint: `/report/${encodeURIComponent(googleId)}`,
        method: 'POST',
      });

      if (!response?.content?.trim()) throw new Error('Relatório vazio');
      setReport(response.content);
      setError(false);
    } catch {
      setGenerationError(true);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <Modal.Header closeButton className='modal-header'>
        <FiFileText size={25} className='text-primary' />
        <Modal.Title>Relatório IA</Modal.Title>
      </Modal.Header>
      <Modal.Body className="modal-body-custom">
        {isLoading ? (
          <p>Carregando relatório...</p>
        ) : error ? (
          <p>Não foi possível carregar o relatório. Tente novamente.</p>
        ) : report ? (
          <Markdown>{report.replace(/\\n/g, '\n')}</Markdown>
        ) : (
          <p>Nenhum relatório encontrado.</p>
        )}
        {generationError && (
          <p role="alert">Não foi possível gerar o relatório. Tente novamente.</p>
        )}
      </Modal.Body>
      <Modal.Footer className='modal-footer'>
        <Button variant='secondary' onClick={handleClose}>
          Confirmar
        </Button>
        <Button variant='primary' onClick={generateReport} disabled={!googleId || isLoading || isGenerating}>
          {isGenerating ? 'Gerando relatório...' : 'Gerar novo relatório'}
        </Button>
      </Modal.Footer>
    </>
  );
};

export default ModalOpenIA;
