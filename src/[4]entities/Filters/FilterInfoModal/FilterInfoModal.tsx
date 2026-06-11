// FilterInfoModal.tsx
import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Image,
} from "@heroui/react";
import { Filter } from "shared/api/filters/filters.types";
import { featureImageLink } from "shared/consts/implant.conts";

interface FilterInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  filter: Filter | null;
}

export const FilterInfoModal: React.FC<FilterInfoModalProps> = ({
  isOpen,
  onClose,
  filter,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <ModalContent>
        <ModalHeader>{filter?.name}</ModalHeader>
        <ModalBody>
          {filter?.features.map((feature) => (
            <div
              key={feature.id}
              className="mb-4 flex items-center justify-between"
            >
              {feature.image && (
                <div className="w-[200px] h-[94px]">
                  <Image
                    src={`${featureImageLink}${feature.image}`}
                    alt={`${feature.name} изображение`}
                    width={100}
                    height={100}
                  />
                </div>
              )}
              <div className="flex gap-2 flex-col w-[80%]">
                <h3>{feature.name}</h3>
                <p className="text-small">
                  {feature.additionalInfo || "Нет дополнительной информации"}
                </p>
              </div>
            </div>
          ))}
        </ModalBody>
        <ModalFooter>
          <Button color="danger" variant="flat" onPress={onClose}>
            Закрыть
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
