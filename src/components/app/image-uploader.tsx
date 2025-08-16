'use client';

import { UploadCloud } from 'lucide-react';
import React, { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onIdentify: (dataUri: string) => void;
}

export default function ImageUploader({ onIdentify }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const handleFile = useCallback((file: File | null) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        variant: 'destructive',
        title: 'Invalid file type',
        description: 'Please upload an image file (e.g., JPG, PNG).',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUri = e.target?.result as string;
      onIdentify(dataUri);
    };
    reader.readAsDataURL(file);
  }, [onIdentify, toast]);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file || null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    handleFile(file || null);
  };

  return (
    <div className="w-full max-w-lg mx-auto text-center">
      <label
        htmlFor="image-upload"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={cn(
          'relative block w-full rounded-lg border-2 border-dashed border-muted-foreground/50 p-12 text-center cursor-pointer transition-colors duration-200 ease-in-out hover:border-primary',
          isDragging && 'border-primary bg-primary/10'
        )}
      >
        <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
        <span className="mt-2 block font-semibold text-foreground">
          Drop an image here or click to upload
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">
          PNG, JPG, GIF up to 10MB
        </span>
        <input
          id="image-upload"
          type="file"
          className="sr-only"
          accept="image/*"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
}
