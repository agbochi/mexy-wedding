import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, Video, BookOpen, X, Upload, Heart } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

type ModalType = 'photos' | 'stories' | null;

const UploadSection = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const handleUpload = (type: string) => {
    toast.success(`Thank you for sharing your ${type}!`, {
      description: 'Your contribution will be reviewed and added to the collection.',
      icon: <Heart className="w-4 h-4 text-burgundy" />,
    });
    setActiveModal(null);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
        <Button
          variant="gold"
          size="xl"
          onClick={() => setActiveModal('photos')}
          className="group w-full sm:w-auto"
        >
          <Camera className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
          Upload Photos & Videos
        </Button>
        
        <Button
          variant="elegant"
          size="xl"
          onClick={() => setActiveModal('stories')}
          className="group w-full sm:w-auto"
        >
          <BookOpen className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
          Share Your Story
        </Button>
      </div>

      {/* Photos/Videos Upload Modal */}
      <Dialog open={activeModal === 'photos'} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="glass-card border-gold/30 max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-foreground flex items-center gap-2">
              <Camera className="w-6 h-6 text-gold" />
              Share Your Memories
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Upload your favorite photos and videos of Mexy & Mirian
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div className="border-2 border-dashed border-gold/40 rounded-xl p-8 text-center hover:border-gold/70 transition-colors cursor-pointer group">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Upload className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <p className="font-body font-medium text-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Images and videos (max 50MB each)
                  </p>
                </div>
              </div>
              <Input
                type="file"
                multiple
                accept="image/*,video/*"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            
            <Input
              placeholder="Your name (optional)"
              className="border-gold/30 focus:border-gold bg-card/50"
            />
            
            <Button
              variant="gold"
              size="lg"
              className="w-full"
              onClick={() => handleUpload('photos')}
            >
              Upload Memories
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stories Modal */}
      <Dialog open={activeModal === 'stories'} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="glass-card border-gold/30 max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-foreground flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-gold" />
              Share Your Story
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Tell us a memorable story about Mexy & Mirian
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <Input
              placeholder="Your name"
              className="border-gold/30 focus:border-gold bg-card/50"
            />
            
            <Input
              placeholder="How do you know the couple?"
              className="border-gold/30 focus:border-gold bg-card/50"
            />
            
            <Textarea
              placeholder="Share your favorite memory or wish for the couple..."
              className="min-h-[150px] border-gold/30 focus:border-gold bg-card/50 resize-none"
            />
            
            <Button
              variant="gold"
              size="lg"
              className="w-full"
              onClick={() => handleUpload('story')}
            >
              Share Your Story
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default UploadSection;
